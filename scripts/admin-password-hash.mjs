import { randomBytes, scrypt as scryptCallback } from "node:crypto";
import { promisify } from "node:util";

const scrypt = promisify(scryptCallback);

function readHiddenPassword() {
  if (!process.stdin.isTTY || typeof process.stdin.setRawMode !== "function") {
    throw new Error("Lance ce script depuis un terminal interactif.");
  }

  return new Promise((resolve, reject) => {
    let password = "";
    process.stdout.write("Mot de passe admin (12 caractères minimum) : ");
    process.stdin.setRawMode(true);
    process.stdin.resume();

    function finish(error) {
      process.stdin.setRawMode(false);
      process.stdin.pause();
      process.stdin.off("data", onData);
      process.stdout.write("\n");
      if (error) reject(error);
      else resolve(password);
    }

    function onData(chunk) {
      for (const character of chunk.toString("utf8")) {
        if (character === "\u0003") {
          finish(new Error("Opération annulée."));
          return;
        }
        if (character === "\r" || character === "\n") {
          finish();
          return;
        }
        if (character === "\u007f" || character === "\b") {
          password = [...password].slice(0, -1).join("");
          process.stdout.write("\b \b");
          continue;
        }
        password += character;
        process.stdout.write("*");
      }
    }

    process.stdin.on("data", onData);
  });
}

try {
  const password = await readHiddenPassword();
  if (password.length < 12) throw new Error("Le mot de passe doit contenir au moins 12 caractères.");

  const salt = randomBytes(16).toString("base64url");
  const hash = await scrypt(password, salt, 64);
  console.log(`ADMIN_PASSWORD_HASH=scrypt$${salt}$${Buffer.from(hash).toString("base64url")}`);
} catch (error) {
  console.error(error instanceof Error ? error.message : "Impossible de générer le hash.");
  process.exitCode = 1;
}