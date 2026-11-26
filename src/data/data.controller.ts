import { Body, Controller, HttpCode, HttpStatus, Logger, Post } from "@nestjs/common";
import { ApiBadRequestResponse, ApiBody, ApiOkResponse, ApiOperation, ApiTags } from "@nestjs/swagger";

import { DataService } from "./data.service.ts"
import { DecryptRequestDto } from "./decrypt-request.dto.ts";
import { DecryptResponseDto } from "./decrypt-response.dto.ts";
import { EncryptRequestDto } from "./encrypt-request.dto.ts";
import { EncryptResponseDto } from "./encrypt-response.dto.ts";

@ApiTags('Data')
@Controller()
export class DataController {
  constructor(private dataService: DataService) {}

  @Post("get-encrypt-data")
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: "Encrypt a given text",
  })
  @ApiBody({ type: EncryptRequestDto })
  @ApiOkResponse({
    type: EncryptResponseDto,
    example: {
      success: {
        summary: "Success",
        value: {
          successful: true,
          error_code: "",
          data: { data1: "kP3x...base64...", data2: "q9Zb...base64..." },
        },
      },
      failed: {
        summary: "Encrypt failed",
        value: { successful: false, error_code: "ENCRYPT_FAILED", data: null },
      },
    }
  })
  @ApiBadRequestResponse({
    description: "Request body failed validation",
    example: {
      successful: false,
      error_code: "INVALID_PAYLOAD",
      data: null,
    },
  })
  getEncryptData(@Body() encryptRequestDto: EncryptRequestDto): EncryptResponseDto {
    Logger.log("Start ecrypt data", "DataController[getEncryptData]")
    try {
      const data = this.dataService.getEncryptData(encryptRequestDto.payload)
      Logger.log(`Data is ${data}`, "DataController[getEncryptData]")
      return { successful: true, error_code: "", data }
    }
    catch(err) {
      Logger.error(`Encrypt failed: ${err instanceof Error ? err.message : String(err)}`, "DataController[getEncryptData]");
      return { successful: false, error_code: "ENCRYPT_FAILED", data: null };
    }
  }

  @Post("get-decrypt-data")
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: "Decrypt a given data set",
  })
  @ApiBody({ type: DecryptRequestDto })
  @ApiOkResponse({
    type: DecryptResponseDto,
    example: {
      success: {
        summary: "Success",
        value: { successful: true, error_code: "", data: { payload: "Hello" } },
      },
      failed: {
        summary: "Decrypt failed",
        value: { successful: false, error_code: "DECRYPT_FAILED", data: null },
      },
    }
  })
  @ApiBadRequestResponse({
    description: "Request body failed validation",
    example: {
      successful: false,
      error_code: "INVALID_PAYLOAD",
      data: null,
    },
  })

  getDecryptData(@Body() descryptRequestDto: DecryptRequestDto): DecryptResponseDto {
    Logger.log("Start decrypt data", "DataController[getDecryptData]")
    const { data1, data2 } = descryptRequestDto
    try {
      const payload = this.dataService.getDecryptData(data1, data2)
      Logger.log(`The payload is ${payload}`, "DataController[getDecryptData]")
      return { successful: true, error_code: "", data: { payload } }
    }
    catch(err) {
      Logger.error(`Decrypt failed: ${err instanceof Error ? err.message : String(err)}`, "DataController[getDecryptData]");
      return { successful: false, error_code: "DECRYPT_FAILED", data: null };
    }
  }
}
