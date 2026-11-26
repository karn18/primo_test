import { ApiProperty } from "@nestjs/swagger";

import { EncryptedDataDto } from "./encrypted-data.dto.ts";

export class EncryptResponseDto {
  @ApiProperty({ example: true })
  successful!: boolean;

  @ApiProperty({
    example: "ENCRYPT_FAILED",
    description: "Empty string on success. ENCRYPT_FAILED on failure.",
  })
  error_code!: string;

  @ApiProperty({
    type: EncryptedDataDto,
    nullable: true,
    description: "Encrypted fields when successful is true; otherwise null.",
  })
  data!: EncryptedDataDto | null;
}
