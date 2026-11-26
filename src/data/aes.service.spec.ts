import { describe, expect, it } from "vitest";
import { AesService } from "./aes.service.ts";

describe("AesService", () => {
	const aesService = new AesService();

	it("should generate a valid AES key", () => {
		const key = aesService.generateKey();
		expect(key).toHaveLength(32);
	});

	it("should encrypt and decrypt a message correctly", () => {
		const key = aesService.generateKey();
		const message = "Hello";
		const encrypted = aesService.encrypt(message, key);
		const decrypted = aesService.decrypt(encrypted, key);
		expect(decrypted).toBe(message);
	});

	it("should throw an error for invalid key length during encryption", () => {
		const invalidKey = Buffer.from("shortkey", "utf8");
		expect(() => aesService.encrypt("test", invalidKey)).toThrow(
			"Invalid key length",
		);
	});
});
