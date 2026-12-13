import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

/**
 * CMS upgrade: drafts and versions for programmes, events and posts; the Team
 * Members collection; new fields on events, programmes, testimonials and site
 * settings; comments on posts.
 *
 * Written against the schema production had at commit 22621c0 (created by
 * Payload's dev push). The steps are guarded so the migration also runs on a
 * dev branch that was partly prepared by hand.
 */
export async function up({ db }: MigrateUpArgs): Promise<void> {
  // 1. Free up type names the drafts feature needs.
  //    programs.status (cohort status) keeps its values under a new type name.
  await db.execute(sql`
  DO $$ BEGIN
    IF EXISTS (SELECT 1 FROM pg_type WHERE typname = 'enum_programs_status')
       AND NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'enum_programs_cohort_status') THEN
      ALTER TYPE "public"."enum_programs_status" RENAME TO "enum_programs_cohort_status";
    END IF;
    -- posts.status (draft/published/archived) is replaced by Payload's _status.
    IF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'posts' AND column_name = 'status') THEN
      ALTER TYPE "public"."enum_posts_status" RENAME TO "enum_posts_status_legacy";
    END IF;
  END $$;
  `)

  // 2. Schema changes, reviewed from the generated diff (no data loss).
  await db.execute(sql`
  CREATE TYPE "public"."enum_programs_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__programs_v_version_thematic_pillar" AS ENUM('healthcare', 'education', 'smes-economic', 'digital-economy', 'music', 'rehabilitation', 'volunteerism', 'health', 'advocacy');
  CREATE TYPE "public"."enum__programs_v_version_cohort_status" AS ENUM('active', 'upcoming', 'in-progress', 'archived');
  CREATE TYPE "public"."enum__programs_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_events_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__events_v_version_category" AS ENUM('health', 'advocacy', 'relief', 'skills', 'outreach');
  CREATE TYPE "public"."enum__events_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_posts_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__posts_v_version_category" AS ENUM('impact-stories', 'press', 'graduations', 'outreaches');
  CREATE TYPE "public"."enum__posts_v_version_status" AS ENUM('draft', 'published');
  CREATE TABLE "programs_highlights" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  CREATE TABLE "_programs_v_version_highlights" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "_programs_v_version_modules_learning_outcomes" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"outcome" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "_programs_v_version_modules" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"module_number" varchar,
  	"title" varchar,
  	"duration" varchar,
  	"description" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "_programs_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_slug" varchar,
  	"version_sort_order" numeric DEFAULT 100,
  	"version_thematic_pillar" "enum__programs_v_version_thematic_pillar",
  	"version_pillar_label" varchar,
  	"version_status" "enum__programs_v_version_cohort_status" DEFAULT 'active',
  	"version_summary" varchar,
  	"version_partner" varchar,
  	"version_hero_image_id" integer,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__programs_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean,
  	"autosave" boolean
  );
  CREATE TABLE "events_key_activities" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  CREATE TABLE "events_collaborators" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar
  );
  CREATE TABLE "_events_v_version_key_activities" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "_events_v_version_collaborators" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "_events_v_version_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"caption" varchar,
  	"_uuid" varchar
  );
  CREATE TABLE "_events_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_slug" varchar,
  	"version_subtitle" varchar,
  	"version_badge_text" varchar,
  	"version_category" "enum__events_v_version_category",
  	"version_event_date" timestamp(3) with time zone,
  	"version_location" varchar,
  	"version_summary" varchar,
  	"version_body" varchar,
  	"version_cover_image_id" integer,
  	"version_featured_on_home" boolean DEFAULT false,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__events_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean,
  	"autosave" boolean
  );
  CREATE TABLE "_posts_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_slug" varchar,
  	"version_category" "enum__posts_v_version_category",
  	"version_published_at" timestamp(3) with time zone,
  	"version_author_id" integer,
  	"version_excerpt" varchar,
  	"version_cover_image_id" integer,
  	"version_content" jsonb,
  	"version_allow_comments" boolean DEFAULT true,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__posts_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean,
  	"autosave" boolean
  );
  CREATE TABLE "team_members" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"role" varchar NOT NULL,
  	"bio" varchar,
  	"photo_id" integer,
  	"email" varchar,
  	"location" varchar DEFAULT 'Rivers State, NG',
  	"visible" boolean DEFAULT true,
  	"sort_order" numeric DEFAULT 100,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  ALTER TABLE "programs_modules" ALTER COLUMN "module_number" DROP NOT NULL;
  ALTER TABLE "programs_modules" ALTER COLUMN "title" DROP NOT NULL;
  ALTER TABLE "programs_modules" ALTER COLUMN "description" DROP NOT NULL;
  ALTER TABLE "submissions" ALTER COLUMN "phone" DROP NOT NULL;
  ALTER TABLE "programs" ALTER COLUMN "title" DROP NOT NULL;
  ALTER TABLE "programs" ALTER COLUMN "slug" DROP NOT NULL;
  ALTER TABLE "programs" ALTER COLUMN "thematic_pillar" DROP NOT NULL;
  ALTER TABLE "programs" ALTER COLUMN "summary" DROP NOT NULL;
  ALTER TABLE "posts" ALTER COLUMN "title" DROP NOT NULL;
  ALTER TABLE "posts" ALTER COLUMN "slug" DROP NOT NULL;
  ALTER TABLE "posts" ALTER COLUMN "category" DROP NOT NULL;
  ALTER TABLE "posts" ALTER COLUMN "excerpt" DROP NOT NULL;
  ALTER TABLE "site_settings" ALTER COLUMN "bank_name" SET DEFAULT 'Union Bank';
  ALTER TABLE "site_settings" ALTER COLUMN "account_name" SET DEFAULT 'CAYWOOD BROWN FOUNDATION';
  ALTER TABLE "site_settings" ALTER COLUMN "account_number" SET DEFAULT '0056692414';
  ALTER TABLE "site_settings" ALTER COLUMN "donation_instructions" SET DEFAULT 'After initiating a transfer, kindly email your payment confirmation or teller reference to caywoodbrowndocs@gmail.com for an official tax receipt.';
  ALTER TABLE "site_settings" ALTER COLUMN "facebook_url" SET DEFAULT 'https://facebook.com/caywoodbrownfoundation';
  ALTER TABLE "site_settings" ALTER COLUMN "instagram_url" SET DEFAULT 'https://instagram.com/caywoodbrownfoundation';
  ALTER TABLE "site_settings" ALTER COLUMN "linkedin_url" SET DEFAULT 'https://linkedin.com/company/caywood-brown-foundation';
  ALTER TABLE "testimonials" ALTER COLUMN "featured_on_home" SET DEFAULT true;
  ALTER TABLE "events" ALTER COLUMN "title" DROP NOT NULL;
  ALTER TABLE "events" ALTER COLUMN "slug" DROP NOT NULL;
  ALTER TABLE "events" ALTER COLUMN "category" DROP NOT NULL;
  ALTER TABLE "events" ALTER COLUMN "event_date" DROP NOT NULL;
  ALTER TABLE "events" ALTER COLUMN "location" DROP NOT NULL;
  ALTER TABLE "events" ALTER COLUMN "summary" DROP NOT NULL;
  ALTER TABLE "users" ALTER COLUMN "login_attempts" SET DEFAULT 0;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "team_members_id" integer;
  ALTER TABLE "programs" ADD COLUMN "sort_order" numeric DEFAULT 100;
  ALTER TABLE "programs" ADD COLUMN "pillar_label" varchar;
  ALTER TABLE "programs" ADD COLUMN "_status" "enum_programs_status" DEFAULT 'draft';
  ALTER TABLE "posts" ADD COLUMN "_status" "enum_posts_status" DEFAULT 'draft';
  ALTER TABLE "site_settings" ADD COLUMN "secondary_email" varchar DEFAULT 'caywoodbrownfoundation@gmail.com';
  ALTER TABLE "testimonials" ADD COLUMN "program_label" varchar;
  ALTER TABLE "testimonials" ADD COLUMN "is_featured_story" boolean DEFAULT false;
  ALTER TABLE "testimonials" ADD COLUMN "headline" varchar;
  ALTER TABLE "testimonials" ADD COLUMN "sort_order" numeric DEFAULT 100;
  ALTER TABLE "events" ADD COLUMN "subtitle" varchar;
  ALTER TABLE "events" ADD COLUMN "badge_text" varchar;
  ALTER TABLE "events" ADD COLUMN "body" varchar;
  ALTER TABLE "events" ADD COLUMN "_status" "enum_events_status" DEFAULT 'draft';
  ALTER TABLE "comments_rels" ADD COLUMN "posts_id" integer;
  ALTER TABLE "programs_highlights" ADD CONSTRAINT "programs_highlights_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."programs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_programs_v_version_highlights" ADD CONSTRAINT "_programs_v_version_highlights_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_programs_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_programs_v_version_modules_learning_outcomes" ADD CONSTRAINT "_programs_v_version_modules_learning_outcomes_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_programs_v_version_modules"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_programs_v_version_modules" ADD CONSTRAINT "_programs_v_version_modules_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_programs_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_programs_v" ADD CONSTRAINT "_programs_v_parent_id_programs_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."programs"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_programs_v" ADD CONSTRAINT "_programs_v_version_hero_image_id_media_id_fk" FOREIGN KEY ("version_hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "events_key_activities" ADD CONSTRAINT "events_key_activities_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."events"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "events_collaborators" ADD CONSTRAINT "events_collaborators_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."events"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_events_v_version_key_activities" ADD CONSTRAINT "_events_v_version_key_activities_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_events_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_events_v_version_collaborators" ADD CONSTRAINT "_events_v_version_collaborators_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_events_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_events_v_version_gallery" ADD CONSTRAINT "_events_v_version_gallery_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_events_v_version_gallery" ADD CONSTRAINT "_events_v_version_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_events_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_events_v" ADD CONSTRAINT "_events_v_parent_id_events_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."events"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_events_v" ADD CONSTRAINT "_events_v_version_cover_image_id_media_id_fk" FOREIGN KEY ("version_cover_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v" ADD CONSTRAINT "_posts_v_parent_id_posts_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."posts"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v" ADD CONSTRAINT "_posts_v_version_author_id_users_id_fk" FOREIGN KEY ("version_author_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v" ADD CONSTRAINT "_posts_v_version_cover_image_id_media_id_fk" FOREIGN KEY ("version_cover_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "team_members" ADD CONSTRAINT "team_members_photo_id_media_id_fk" FOREIGN KEY ("photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "programs_highlights_order_idx" ON "programs_highlights" USING btree ("_order");
  CREATE INDEX "programs_highlights_parent_id_idx" ON "programs_highlights" USING btree ("_parent_id");
  CREATE INDEX "_programs_v_version_highlights_order_idx" ON "_programs_v_version_highlights" USING btree ("_order");
  CREATE INDEX "_programs_v_version_highlights_parent_id_idx" ON "_programs_v_version_highlights" USING btree ("_parent_id");
  CREATE INDEX "_programs_v_version_modules_learning_outcomes_order_idx" ON "_programs_v_version_modules_learning_outcomes" USING btree ("_order");
  CREATE INDEX "_programs_v_version_modules_learning_outcomes_parent_id_idx" ON "_programs_v_version_modules_learning_outcomes" USING btree ("_parent_id");
  CREATE INDEX "_programs_v_version_modules_order_idx" ON "_programs_v_version_modules" USING btree ("_order");
  CREATE INDEX "_programs_v_version_modules_parent_id_idx" ON "_programs_v_version_modules" USING btree ("_parent_id");
  CREATE INDEX "_programs_v_parent_idx" ON "_programs_v" USING btree ("parent_id");
  CREATE INDEX "_programs_v_version_version_slug_idx" ON "_programs_v" USING btree ("version_slug");
  CREATE INDEX "_programs_v_version_version_hero_image_idx" ON "_programs_v" USING btree ("version_hero_image_id");
  CREATE INDEX "_programs_v_version_version_updated_at_idx" ON "_programs_v" USING btree ("version_updated_at");
  CREATE INDEX "_programs_v_version_version_created_at_idx" ON "_programs_v" USING btree ("version_created_at");
  CREATE INDEX "_programs_v_version_version__status_idx" ON "_programs_v" USING btree ("version__status");
  CREATE INDEX "_programs_v_created_at_idx" ON "_programs_v" USING btree ("created_at");
  CREATE INDEX "_programs_v_updated_at_idx" ON "_programs_v" USING btree ("updated_at");
  CREATE INDEX "_programs_v_latest_idx" ON "_programs_v" USING btree ("latest");
  CREATE INDEX "_programs_v_autosave_idx" ON "_programs_v" USING btree ("autosave");
  CREATE INDEX "events_key_activities_order_idx" ON "events_key_activities" USING btree ("_order");
  CREATE INDEX "events_key_activities_parent_id_idx" ON "events_key_activities" USING btree ("_parent_id");
  CREATE INDEX "events_collaborators_order_idx" ON "events_collaborators" USING btree ("_order");
  CREATE INDEX "events_collaborators_parent_id_idx" ON "events_collaborators" USING btree ("_parent_id");
  CREATE INDEX "_events_v_version_key_activities_order_idx" ON "_events_v_version_key_activities" USING btree ("_order");
  CREATE INDEX "_events_v_version_key_activities_parent_id_idx" ON "_events_v_version_key_activities" USING btree ("_parent_id");
  CREATE INDEX "_events_v_version_collaborators_order_idx" ON "_events_v_version_collaborators" USING btree ("_order");
  CREATE INDEX "_events_v_version_collaborators_parent_id_idx" ON "_events_v_version_collaborators" USING btree ("_parent_id");
  CREATE INDEX "_events_v_version_gallery_order_idx" ON "_events_v_version_gallery" USING btree ("_order");
  CREATE INDEX "_events_v_version_gallery_parent_id_idx" ON "_events_v_version_gallery" USING btree ("_parent_id");
  CREATE INDEX "_events_v_version_gallery_image_idx" ON "_events_v_version_gallery" USING btree ("image_id");
  CREATE INDEX "_events_v_parent_idx" ON "_events_v" USING btree ("parent_id");
  CREATE INDEX "_events_v_version_version_slug_idx" ON "_events_v" USING btree ("version_slug");
  CREATE INDEX "_events_v_version_version_cover_image_idx" ON "_events_v" USING btree ("version_cover_image_id");
  CREATE INDEX "_events_v_version_version_updated_at_idx" ON "_events_v" USING btree ("version_updated_at");
  CREATE INDEX "_events_v_version_version_created_at_idx" ON "_events_v" USING btree ("version_created_at");
  CREATE INDEX "_events_v_version_version__status_idx" ON "_events_v" USING btree ("version__status");
  CREATE INDEX "_events_v_created_at_idx" ON "_events_v" USING btree ("created_at");
  CREATE INDEX "_events_v_updated_at_idx" ON "_events_v" USING btree ("updated_at");
  CREATE INDEX "_events_v_latest_idx" ON "_events_v" USING btree ("latest");
  CREATE INDEX "_events_v_autosave_idx" ON "_events_v" USING btree ("autosave");
  CREATE INDEX "_posts_v_parent_idx" ON "_posts_v" USING btree ("parent_id");
  CREATE INDEX "_posts_v_version_version_slug_idx" ON "_posts_v" USING btree ("version_slug");
  CREATE INDEX "_posts_v_version_version_author_idx" ON "_posts_v" USING btree ("version_author_id");
  CREATE INDEX "_posts_v_version_version_cover_image_idx" ON "_posts_v" USING btree ("version_cover_image_id");
  CREATE INDEX "_posts_v_version_version_updated_at_idx" ON "_posts_v" USING btree ("version_updated_at");
  CREATE INDEX "_posts_v_version_version_created_at_idx" ON "_posts_v" USING btree ("version_created_at");
  CREATE INDEX "_posts_v_version_version__status_idx" ON "_posts_v" USING btree ("version__status");
  CREATE INDEX "_posts_v_created_at_idx" ON "_posts_v" USING btree ("created_at");
  CREATE INDEX "_posts_v_updated_at_idx" ON "_posts_v" USING btree ("updated_at");
  CREATE INDEX "_posts_v_latest_idx" ON "_posts_v" USING btree ("latest");
  CREATE INDEX "_posts_v_autosave_idx" ON "_posts_v" USING btree ("autosave");
  CREATE INDEX "team_members_photo_idx" ON "team_members" USING btree ("photo_id");
  CREATE INDEX "team_members_updated_at_idx" ON "team_members" USING btree ("updated_at");
  CREATE INDEX "team_members_created_at_idx" ON "team_members" USING btree ("created_at");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_team_members_fk" FOREIGN KEY ("team_members_id") REFERENCES "public"."team_members"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "comments_rels" ADD CONSTRAINT "comments_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_team_members_id_idx" ON "payload_locked_documents_rels" USING btree ("team_members_id");
  CREATE INDEX "programs__status_idx" ON "programs" USING btree ("_status");
  CREATE INDEX "posts__status_idx" ON "posts" USING btree ("_status");
  CREATE INDEX "events__status_idx" ON "events" USING btree ("_status");
  CREATE INDEX "comments_rels_posts_id_idx" ON "comments_rels" USING btree ("posts_id");
  `)

  // 3. Data: content that was live before drafts existed stays live, and old
  //    post statuses carry over. Then the old posts column goes.
  await db.execute(sql`
  UPDATE "programs" SET "_status" = 'published' WHERE "_status" IS NULL OR "_status" = 'draft';
  UPDATE "events" SET "_status" = 'published' WHERE "_status" IS NULL OR "_status" = 'draft';
  DO $$ BEGIN
    IF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'posts' AND column_name = 'status') THEN
      UPDATE "posts" SET "_status" = CASE WHEN "status"::text = 'published' THEN 'published' ELSE 'draft' END::"enum_posts_status";
      ALTER TABLE "posts" DROP COLUMN "status";
      DROP TYPE IF EXISTS "public"."enum_posts_status_legacy";
    END IF;
  END $$;
  `)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  // Removes everything up() added. Draft history and team members are lost;
  // posts get a plain status column back (published posts stay published).
  await db.execute(sql`
  CREATE TYPE "public"."enum_posts_status_legacy" AS ENUM('draft', 'published', 'archived');
  ALTER TABLE "posts" ADD COLUMN "status" "enum_posts_status_legacy" DEFAULT 'draft';
  UPDATE "posts" SET "status" = CASE WHEN "_status"::text = 'published' THEN 'published' ELSE 'draft' END::"enum_posts_status_legacy";
  DROP TABLE IF EXISTS "_events_v_version_collaborators", "_events_v_version_gallery", "_events_v_version_key_activities", "_events_v",
    "_posts_v", "_programs_v_version_highlights", "_programs_v_version_modules_learning_outcomes", "_programs_v_version_modules", "_programs_v",
    "events_collaborators", "events_key_activities", "programs_highlights", "team_members" CASCADE;
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN IF EXISTS "team_members_id";
  ALTER TABLE "comments_rels" DROP COLUMN IF EXISTS "posts_id";
  ALTER TABLE "programs" DROP COLUMN IF EXISTS "sort_order", DROP COLUMN IF EXISTS "pillar_label", DROP COLUMN IF EXISTS "_status";
  ALTER TABLE "posts" DROP COLUMN IF EXISTS "_status";
  ALTER TABLE "events" DROP COLUMN IF EXISTS "subtitle", DROP COLUMN IF EXISTS "badge_text", DROP COLUMN IF EXISTS "body", DROP COLUMN IF EXISTS "_status";
  ALTER TABLE "testimonials" DROP COLUMN IF EXISTS "program_label", DROP COLUMN IF EXISTS "is_featured_story", DROP COLUMN IF EXISTS "headline", DROP COLUMN IF EXISTS "sort_order";
  ALTER TABLE "site_settings" DROP COLUMN IF EXISTS "secondary_email";
  DROP TYPE IF EXISTS "public"."enum_posts_status";
  ALTER TYPE "public"."enum_posts_status_legacy" RENAME TO "enum_posts_status";
  DROP TYPE IF EXISTS "public"."enum_programs_status";
  ALTER TYPE "public"."enum_programs_cohort_status" RENAME TO "enum_programs_status";
  DROP TYPE IF EXISTS "public"."enum_events_status";
  DO $$ DECLARE t text; BEGIN
    FOR t IN SELECT typname FROM pg_type WHERE typtype = 'e' AND typname LIKE 'enum\\_\\_%' LOOP
      EXECUTE format('DROP TYPE IF EXISTS %I', t);
    END LOOP;
  END $$;
  `)
}
