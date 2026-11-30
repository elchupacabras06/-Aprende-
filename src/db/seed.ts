import "dotenv/config";
import { db } from "./index";
import { adultUsers, childProfiles, adultChildProfiles } from "./schema";

async function seed() {
  await db.delete(adultChildProfiles);
  await db.delete(childProfiles);
  await db.delete(adultUsers);

  const [adult] = await db
    .insert(adultUsers)
    .values({
      name: "María González",
      email: "maria.gonzalez@ejemplo.com",
    })
    .returning({ id: adultUsers.id });

  const children = await db
    .insert(childProfiles)
    .values([
      {
        displayName: "Lucas",
        age: 7,
        birthMonth: 3,
        avatarKey: "/avatars/nino-1.jpg",
      },
      {
        displayName: "Sofía",
        age: 9,
        birthMonth: 8,
        avatarKey: "/avatars/nina-1.jpg",
      },
      {
        displayName: "Mateo",
        age: 6,
        birthMonth: 11,
        avatarKey: "/avatars/nino-2.jpg",
      },
      {
        displayName: "Valentina",
        age: 10,
        birthMonth: 1,
        avatarKey: "/avatars/nino-3.jpg",
      },
    ])
    .returning({ id: childProfiles.id, displayName: childProfiles.displayName });

  await db.insert(adultChildProfiles).values(
    children.map((child, index) => ({
      adultUserId: adult.id,
      childProfileId: child.id,
      relationshipLabel: index === 1 ? "Mamá" : "Familiar responsable",
    })),
  );

  console.log("Seed completado:", { adult, children });
}

seed().catch((error) => {
  console.error("Error en seed:", error);
  process.exit(1);
});
