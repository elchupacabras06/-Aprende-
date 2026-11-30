import { eq } from "drizzle-orm";
import { db } from "@/db";
import { adultUsers, childProfiles, adultChildProfiles } from "@/db/schema";

export async function getAdultWithChildren() {
  const adults = await db.select().from(adultUsers);
  const adult = adults[0];
  if (!adult) return null;

  const children = await db
    .select({
      id: childProfiles.id,
      displayName: childProfiles.displayName,
      age: childProfiles.age,
      birthMonth: childProfiles.birthMonth,
      avatarKey: childProfiles.avatarKey,
      relationshipLabel: adultChildProfiles.relationshipLabel,
    })
    .from(adultChildProfiles)
    .innerJoin(childProfiles, eq(adultChildProfiles.childProfileId, childProfiles.id))
    .where(eq(adultChildProfiles.adultUserId, adult.id));

  return { ...adult, children };
}
