import { ApiProperty } from "@nestjs/swagger";
import { DecryptedDataDto } from "./decrypted-data.dto.ts";

export class DecryptResponseDto {
  @ApiProperty({ example: true })
  successful!: boolean;

  @ApiProperty({
    example: "",
    description: "Empty string on success. DECRYPT_FAILED on failure.",
  })
  error_code!: string;

  @ApiProperty({
    type: DecryptedDataDto,
    nullable: true,
    description: "Decrypted payload when successful is true; otherwise null.",
  })
  data!: DecryptedDataDto | null;
}
