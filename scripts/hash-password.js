/**
 * Genera el hash bcrypt de una contraseña para usar como
 * ADMIN_PASSWORD_HASH en tu archivo .env.local
 *
 * Uso:
 *   node scripts/hash-password.js "tu-contraseña"
 */
const bcrypt = require("bcryptjs");

const password = process.argv[2];

if (!password) {
  console.error("Uso: node scripts/hash-password.js \"tu-contraseña\"");
  process.exit(1);
}

const hash = bcrypt.hashSync(password, 10);
console.log("\nAgrega esta línea a tu archivo .env.local:\n");
console.log(`ADMIN_PASSWORD_HASH=${hash}\n`);
