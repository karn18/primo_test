import { ApiProperty } from "@nestjs/swagger";

export class DecryptedDataDto {
  @ApiProperty({
    description: "Payload.",
    example: "Hello",
  })
  payload!: string;
}
