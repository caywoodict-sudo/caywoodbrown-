// Read-only backup of every table (schema + data) to backups/<host>-<time>/.
// Usage: node scripts/backup-database.mjs PRODUCTION_DATABASE_URI
import { createRequire } from 'module'
import fs from 'fs'
import path from 'path'

const varName = process.argv[2] || 'DATABASE_URI'
const base = createRequire(process.cwd() + '/package.json').resolve('@payloadcms/db-postgres')
const pg = createRequire(base)('pg')
const line = fs.readFileSync('.env', 'utf8').match(new RegExp(`^${varName}=(.*)$`, 'm'))
if (!line) throw new Error(`${varName} not found in .env`)
const url = line[1].trim()
const host = new URL(url).hostname.split('.')[0]
const dir = path.join('backups', `${host}-${new Date().toISOString().replace(/[:.]/g, '-')}`)
fs.mkdirSync(dir, { recursive: true })

const c = new pg.Client({ connectionString: url, ssl: { rejectUnauthorized: false } })
await c.connect()
await c.query('begin isolation level repeatable read read only')
const tables = (await c.query(`select table_name from information_schema.tables where table_schema='public' and table_type='BASE TABLE' order by 1`)).rows.map((r) => r.table_name)
const schema = {}
let total = 0
for (const t of tables) {
  schema[t] = (await c.query(
    `select column_name, data_type, udt_name, is_nullable, column_default from information_schema.columns where table_name=$1 order by ordinal_position`, [t])).rows
  const rows = (await c.query(`select * from "${t}"`)).rows
  fs.writeFileSync(path.join(dir, `${t}.json`), JSON.stringify(rows, null, 2))
  total += rows.length
}
schema.__enums = (await c.query(`select t.typname, array_agg(e.enumlabel order by e.enumsortorder) labels from pg_type t join pg_enum e on e.enumtypid=t.oid group by 1 order by 1`)).rows
fs.writeFileSync(path.join(dir, '_schema.json'), JSON.stringify(schema, null, 2))
await c.query('commit')
await c.end()
console.log(`Backed up ${tables.length} tables, ${total} rows to ${dir}`)
