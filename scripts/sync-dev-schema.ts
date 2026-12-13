// Dev only: starts Payload once so it pushes the current schema to the
// database in DATABASE_URI. Refuses to run with NODE_ENV=production.
import { getPayload } from 'payload'
import config from '../payload.config'

if (process.env.NODE_ENV === 'production') {
console.error('Refusing to push schema with NODE_ENV=production. Use migrations.')
process.exit(1)
}

const payload = await getPayload({ config })
const users = await payload.count({ collection: 'users' })
console.log(`Schema in sync. Users: ${users.totalDocs}`)
process.exit(0)
