import { integer, primaryKey, sqliteTable, text } from "drizzle-orm/sqlite-core";
import { sql } from "drizzle-orm";
import { adultUsers } from "./adult-users";
import { childProfiles } from "./child-profiles";

export const adultChildProfiles = sqliteTable(
  "adult_child_profiles",
  {
    adultUserId: integer("adult_user_id")
      .notNull()
      .references(() => adultUsers.id, { onDelete: "cascade" }),
    childProfileId: integer("child_profile_id")
      .notNull()
      .references(() => childProfiles.id, { onDelete: "cascade" }),
    relationshipLabel: text("relationship_label"),
    createdAt: text("created_at")
      .notNull()
      .default(sql`(CURRENT_TIMESTAMP)`),
  },
  (table) => [
    primaryKey({ columns: [table.adultUserId, table.childProfileId] }),
  ],
);
