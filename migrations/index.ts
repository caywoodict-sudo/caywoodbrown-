import * as migration_20261213_100626_cms_drafts_team from './20261213_100626_cms_drafts_team';
import * as migration_20261213_120000_backfill_versions from './20261213_120000_backfill_versions';

export const migrations = [
  {
    up: migration_20261213_100626_cms_drafts_team.up,
    down: migration_20261213_100626_cms_drafts_team.down,
    name: '20261213_100626_cms_drafts_team'
  },
  {
    up: migration_20261213_120000_backfill_versions.up,
    down: migration_20261213_120000_backfill_versions.down,
    name: '20261213_120000_backfill_versions'
  },
];
