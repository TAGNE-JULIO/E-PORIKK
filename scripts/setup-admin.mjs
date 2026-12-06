import fs from "node:fs";
import path from "node:path";
import { randomBytes, scrypt as scryptCallback } from "node:crypto";
import { promisify } from "node:util";
import { createInterface } from "node:readline/promises";
import { fileURLToPath } from "node:url";
import { Client } from "pg";

const scrypt = promisify(scryptCallback);
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const envPath = path.join(root, ".env.local");
const databaseName = "eporikk";

function readHidden(prompt) {
  if (!process.stdin.isTTY || typeof process.stdin.setRawMode !== "function") {
    throw new Error("Lance `npm run admin:setup` depuis le terminal intégré interactif.");
  }

  return new Promise((resolve, reject) => {
    let value = "";
    let finished = false;
    process.stdout.write(prompt);
    process.stdin.setRawMode(true);
    process.stdin.resume();

    function finish(error) {
      if (finished) return;
      finished = true;
      process.stdin.setRawMode(false);
      process.stdin.pause();
      process.stdin.off("data", onData);
      process.stdout.write("\n");
      if (error) reject(error);
      else resolve(value);
    }

    function onData(chunk) {
      for (const character of chunk.toString("utf8")) {
        if (character === "\u0003") {
          finish(new Error("Configuration annulée."));
          return;
        }
        if (character === "\r" || character === "\n") {
          finish();
          return;
        }
        if (character === "\u007f" || character === "\b") {
          value = [...value].slice(0, -1).join("");
          process.stdout.write("\b \b");
          continue;
        }
        value += character;
        process.stdout.write("*");
      }
    }

    process.stdin.on("data", onData);
  });
}

async function readAdminEmail() {
  const terminal = createInterface({ input: process.stdin, output: process.stdout });
  try {
    const answer = await terminal.question("E-mail administrateur [admin@eporikk.org] : ");
    const email = answer.trim() || "admin@eporikk.org";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      throw new Error("Adresse e-mail invalide.");
    }
    return email;
  } finally {
    terminal.close();
  }
}

async function main() {
  if (fs.existsSync(envPath)) {
    throw new Error(".env.local existe déjà; protège-le et configure ses variables sans l'écraser.");
  }

  const email = await readAdminEmail();
  const postgresPassword = await readHidden("Mot de passe PostgreSQL pour l'utilisateur postgres : ");
  if (!postgresPassword) throw new Error("Le mot de passe PostgreSQL ne peut pas être vide.");

  const adminPassword = await readHidden("Nouveau mot de passe administrateur (12 caractères minimum) : ");
  if (adminPassword.length < 12 || adminPassword.length > 256) {
    throw new Error("Le mot de passe administrateur doit contenir entre 12 et 256 caractères.");
  }
  const confirmation = await readHidden("Confirme le mot de passe administrateur : ");
  if (adminPassword !== confirmation) throw new Error("Les mots de passe administrateur ne correspondent pas.");

  const client = new Client({
    host: "localhost",
    port: 5432,
    user: "postgres",
    password: postgresPassword,
    database: "postgres",
    connectionTimeoutMillis: 5000,
  });

  try {
    await client.connect();
    const existingDatabase = await client.query("SELECT 1 FROM pg_database WHERE datname = $1", [databaseName]);
    if (existingDatabase.rowCount === 0) await client.query(`CREATE DATABASE ${databaseName}`);
  } catch {
    throw new Error("Connexion PostgreSQL impossible; vérifie le service local et le mot de passe postgres.");
  } finally {
    await client.end().catch(() => undefined);
  }

  const salt = randomBytes(16).toString("base64url");
  const passwordHash = Buffer.from(await scrypt(adminPassword, salt, 64)).toString("base64url");
  const sessionSecret = randomBytes(48).toString("base64url");
  const databaseUrl = `postgresql://postgres:${encodeURIComponent(postgresPassword)}@localhost:5432/${databaseName}`;
  const envFile = [
    `DATABASE_URL=${databaseUrl}`,
    `ADMIN_EMAIL=${email}`,
    `ADMIN_PASSWORD_HASH=scrypt$${salt}$${passwordHash}`,
    `ADMIN_SESSION_SECRET=${sessionSecret}`,
    "",
  ].join("\n");

  fs.writeFileSync(envPath, envFile, { encoding: "utf8", mode: 0o600, flag: "wx" });
  console.log(`Configuration locale créée pour ${email}. Redémarre le serveur Next.js pour l'appliquer.`);
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : "La configuration admin a échoué.");
  process.exitCode = 1;
});