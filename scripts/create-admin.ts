import "dotenv/config";
import { auth } from "@/lib/auth";

/**
 * Creates an initial user so you can sign in before the RBAC/seed step exists.
 *
 * Usage:
 *   npx tsx scripts/create-admin.ts [email] [password] [name]
 *   npx tsx scripts/create-admin.ts admin@novaerp.dev "StrongPass123!" "Ada Lovelace"
 *
 * Once RBAC lands, role assignment moves into prisma/seed.ts.
 */
async function main() {
  const email = process.argv[2] ?? "admin@novaerp.dev";
  const password = process.argv[3] ?? "ChangeMe123!";
  const name = process.argv[4] ?? "Admin";

  await auth.api.signUpEmail({ body: { email, password, name } });

  console.info("✓ User created");
  console.info(`  email:    ${email}`);
  console.info(`  password: ${password}`);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("Failed to create user:", error);
    process.exit(1);
  });
