import { Test, TestingModule } from "@nestjs/testing";
import { INestApplication } from "@nestjs/common";
import request from "supertest";
import { App } from "supertest/types.js";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { AppModule } from "./../src/app.module.ts";
import { setupApp } from "../src/main.ts";

describe("DataController (e2e)", () => {
	let app: INestApplication<App>;

	beforeEach(async () => {
		const moduleFixture: TestingModule = await Test.createTestingModule({
			imports: [AppModule],
		}).compile();

		app = moduleFixture.createNestApplication();
		setupApp(app);
		await app.init();
	});

	afterEach(async () => {
		await app.close();
	});

	it("Encrypt and decrypt data", async () => {
		const message = "hi";
		const encResponse = await request(app.getHttpServer())
			.post("/get-encrypt-data")
			.send({ payload: message });

		expect(encResponse.status).equal(200);
		expect(encResponse.body.successful).equal(true);
		const { data1, data2 } = encResponse.body.data;
		expect(data1).toBeTruthy();
		expect(data2).toBeTruthy();

		const deResponse = await request(app.getHttpServer())
			.post("/get-decrypt-data")
			.send({ data1, data2 });
		expect(deResponse.status).equal(200);
		const { payload } = deResponse.body.data;
		expect(payload).equal(message);
	});

	describe("getEncryptData", () => {
		it("returns 200 when payload is empty", async () => {
			const response = await request(app.getHttpServer())
				.post("/get-encrypt-data")
				.send({ payload: "" });

			expect(response.status).equal(200);
		});

		it("returns 200 when payload <= 2000", async () => {
			const response = await request(app.getHttpServer())
				.post("/get-encrypt-data")
				.send({ payload: "x".repeat(2000) });

			expect(response.status).equal(200);
		});

		it("returns 400 INVALID_PAYLOAD when payload is missing", async () => {
			const response = await request(app.getHttpServer())
				.post("/get-encrypt-data")
				.send({});

			expect(response.status).equal(400);
			expect(response.body.error_code).equal("INVALID_PAYLOAD");
		});

		it("returns 400 INVALID_PAYLOAD when payload > 2000", async () => {
			const response = await request(app.getHttpServer())
				.post("/get-encrypt-data")
				.send({ payload: "x".repeat(2001) });

			expect(response.status).equal(400);
			expect(response.body.error_code).equal("INVALID_PAYLOAD");
		});
	});

	describe("getDecryptData", () => {
		let data1: string;
		let data2: string;
		const message = "hi";

		beforeEach(async () => {
			const response = await request(app.getHttpServer())
				.post("/get-encrypt-data")
				.send({ payload: message });

			expect(response.status).equal(200);
			expect(response.body.successful).equal(true);
			({ data1, data2 } = response.body.data);
			expect(data1).toBeTruthy();
			expect(data2).toBeTruthy();
		});

		it("returns 200 and the original payload", async () => {
			const response = await request(app.getHttpServer())
				.post("/get-decrypt-data")
				.send({ data1, data2 });

			expect(response.status).equal(200);
			expect(response.body.successful).equal(true);
			const { payload } = response.body.data;
			expect(payload).equal(message);
		});

		it("returns 400 INVALID_PAYLOAD when data1 is missing", async () => {
			const response = await request(app.getHttpServer())
				.post("/get-decrypt-data")
				.send({ data2 });

			expect(response.status).equal(400);
			expect(response.body.error_code).equal("INVALID_PAYLOAD");
		});

		it("returns 400 INVALID_PAYLOAD when data2 is missing", async () => {
			const response = await request(app.getHttpServer())
				.post("/get-decrypt-data")
				.send({ data1 });

			expect(response.status).equal(400);
			expect(response.body.error_code).equal("INVALID_PAYLOAD");
		});
	});
});
