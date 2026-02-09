CREATE TABLE IF NOT EXISTS "comments" (
  "id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  "user_id" integer NOT NULL REFERENCES "users"("id"),
  "page" varchar(32) NOT NULL,
  "content" text NOT NULL,
  "created_at" timestamp DEFAULT now()
);

CREATE INDEX IF NOT EXISTS "comments_page_idx" ON "comments" ("page");
