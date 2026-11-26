import crypto from "node:crypto";
import { Injectable } from "@nestjs/common";

import { AesService } from "./aes.service.ts";
import { EncryptedDataDto } from "./encrypted-data.dto.ts";

@Injectable()
export class DataService {
	private readonly privateKey: crypto.KeyObject;
	private readonly publicKey: crypto.KeyObject;

	constructor(private readonly aes: AesService) {
		// Drawback: I don't persist or load the public/private key from disk
		// When service restart, it always generate new public and private key.
		// You can get the mismatch public key and get DECRYPT_FAILED
		const { privateKey, publicKey } = crypto.generateKeyPairSync("rsa", {
			modulusLength: 2048,
		});
		this.privateKey = privateKey;
		this.publicKey = publicKey;
	}

	getEncryptData(payload: string): EncryptedDataDto {
		const aesKey = this.aes.generateKey(); // step 2: generate AES Key
		const data2 = this.aes.encrypt(payload, aesKey); // step 3: encrypt payload with aesKey
		const data1 = crypto
			.privateEncrypt(this.privateKey, aesKey)
			.toString("base64"); // step 4: encrypt key with private key
		return { data1, data2 };
	}

	getDecryptData(data1: string, data2: string) {
		const aesKey = crypto.publicDecrypt(
			this.publicKey,
			Buffer.from(data1, "base64"),
		);
		const payload = this.aes.decrypt(data2, aesKey);
		return payload;
	}
}
