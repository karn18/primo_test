import crypto from "node:crypto";
import { Injectable } from "@nestjs/common";

const ALGORITHM = "aes-256-cbc";
const KEY_LENGTH = 32; // AES-256 needs a 32-byte key
const IV_LENGTH = 16;

/* AES-256-CBC encryption with Node's built-in crypto module.
 *
 * References:
 * - https://mojoauth.com/security-guides/aes-256-encryption--nodejs
 * - https://github.com/orz14/crypt-ts/blob/main/src/index.ts
 * - https://www.honeybadger.io/blog/encryption-and-decryption-in-typescript/

 */
@Injectable()
export class AesService {
	generateKey(): Buffer {
		// return crypto.randomBytes(KEY_LENGTH / 2).toString("hex");
		return crypto.randomBytes(KEY_LENGTH);
	}

	encrypt(text: string, key: Buffer): string {
		const iv = crypto.randomBytes(IV_LENGTH);
		const cipher = crypto.createCipheriv(ALGORITHM, key, iv);
		const encrypted = Buffer.concat([
			cipher.update(text, "utf8"),
			cipher.final(),
		]);
		return Buffer.concat([iv, encrypted]).toString("base64");
	}

	decrypt(data: string, key: Buffer): string {
		const raw = Buffer.from(data, "base64");
		const iv = raw.subarray(0, IV_LENGTH);
		const encrypted = raw.subarray(IV_LENGTH);
		const decipher = crypto.createDecipheriv(ALGORITHM, key, iv);
		const decrypted = Buffer.concat([
			decipher.update(encrypted),
			decipher.final(),
		]);
		return decrypted.toString("utf8");
	}
}
