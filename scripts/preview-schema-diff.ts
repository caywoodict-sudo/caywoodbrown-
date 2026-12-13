// Prints the SQL needed to bring the database in DATABASE_URI up to the
// current Payload schema, without running it. Run with PAYLOAD_DB_PUSH=false.
import fs from 'fs'
import { getPayload } from 'payload'
import config from '../payload.config'

const payload = await getPayload({ config })
const adapter = payload.db as any
const { pushSchema } = adapter.requireDrizzleKit()
const { statementsToExecute, warnings, hasDataLoss } = await pushSchema(adapter.schema, adapter.drizzle, ['public'])
const out = process.argv[2] || 'schema-diff.sql'
fs.writeFileSync(out, statementsToExecute.join(';\n') + ';\n')
console.log(`${statementsToExecute.length} statements written to ${out}`)
console.log('hasDataLoss:', hasDataLoss)
for (const w of warnings) console.log('WARNING:', w)
process.exit(0)
