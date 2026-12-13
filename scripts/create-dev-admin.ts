// Creates (or resets) a test admin on the dev database from DEV_ADMIN_EMAIL /
// DEV_ADMIN_PASSWORD in .env. Refuses to run in production.
import { getPayload } from 'payload'
import config from '../payload.config'

const email = process.env.DEV_ADMIN_EMAIL
const password = process.env.DEV_ADMIN_PASSWORD
if (process.env.NODE_ENV === 'production') throw new Error('Not for production.')
if (!email || !password || password.length < 16) throw new Error('Set DEV_ADMIN_EMAIL and a 16+ character DEV_ADMIN_PASSWORD in .env')

const payload = await getPayload({ config })
const { docs } = await payload.find({ collection: 'users', where: { email: { equals: email } }, limit: 1 })
if (docs[0]) {
  await payload.update({ collection: 'users', id: docs[0].id, data: { password, role: 'admin', loginAttempts: 0, lockUntil: null } })
  console.log('Test admin reset:', email)
} else {
  await payload.create({ collection: 'users', data: { name: 'Dev Test Admin', email, password, role: 'admin' } })
  console.log('Test admin created:', email)
}
process.exit(0)
