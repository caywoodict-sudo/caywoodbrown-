import { MigrateUpArgs, MigrateDownArgs } from '@payloadcms/db-postgres'

/**
 * Programmes and events that existed before drafts were turned on have no
 * version history, so the admin list (which reads versions) shows them as
 * empty. Saving each one once through Payload writes its first version.
 */
export async function up({ payload, req }: MigrateUpArgs): Promise<void> {
  for (const collection of ['programs', 'events'] as const) {
    const { docs } = await payload.find({ collection, depth: 0, limit: 1000, pagination: false, req })
    for (const doc of docs) {
      const { totalDocs } = await payload.countVersions({
        collection,
        where: { parent: { equals: doc.id } },
        req,
      })
      if (totalDocs > 0) continue
      await payload.update({
        collection,
        id: doc.id,
        data: { _status: 'published' },
        depth: 0,
        req,
        context: { disableRevalidate: true },
      })
      payload.logger.info(`Backfilled first version for ${collection} ${doc.id}`)
    }
  }
}

export async function down({ payload, req }: MigrateDownArgs): Promise<void> {
  // Version history only; the documents themselves are untouched.
  for (const collection of ['programs', 'events'] as const) {
    await payload.db.deleteVersions({ collection, where: {}, req })
  }
}
