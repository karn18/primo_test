import { Test, type TestingModule } from "@nestjs/testing";
import { DataController } from "./data.controller.ts";
import { DataService } from "./data.service.ts";

describe("DataController", () => {
	let controller: DataController;
	const dataService = {
		getEncryptData: vi.fn(),
		getDecryptData: vi.fn(),
	};

	beforeEach(async () => {
		const module: TestingModule = await Test.createTestingModule({
			controllers: [DataController],
			providers: [{ provide: DataService, useValue: dataService }],
		}).compile();

		controller = module.get<DataController>(DataController);
	});

	describe("getEncryptData", () => {
		it("should return successful encrypt response", () => {
			dataService.getEncryptData.mockReturnValue({
				data1: "encrypt_data1",
				data2: "encrypted_data2",
			});

			expect(controller.getEncryptData({ payload: "hi" })).toEqual({
				successful: true,
				error_code: "",
				data: { data1: "encrypt_data1", data2: "encrypted_data2" },
			});
		});

		it("should return failed with error ENCRYPT_FAILED", () => {
			dataService.getEncryptData.mockImplementation(() => {
				throw new Error("encrypted failed");
			});

			expect(controller.getEncryptData({ payload: "hi" })).toEqual({
				successful: false,
				error_code: "ENCRYPT_FAILED",
				data: null,
			});
		});
	});

	describe("getDecryptData", () => {
		it("should return successful decrypt response", () => {
			dataService.getDecryptData.mockReturnValue("hi");

			expect(
				controller.getDecryptData({
					data1: "encrypted_data1",
					data2: "encrypted_data2",
				}),
			).toEqual({
				successful: true,
				error_code: "",
				data: { payload: "hi" },
			});
		});

		it("should return failed with error DECRYPT_FAILED", () => {
			dataService.getDecryptData.mockImplementation(() => {
				throw new Error("decrypted failed");
			});

			expect(
				controller.getDecryptData({
					data1: "encrypted_data1",
					data2: "encrypted_data2",
				}),
			).toEqual({
				successful: false,
				error_code: "DECRYPT_FAILED",
				data: null,
			});
		});
	});
});
