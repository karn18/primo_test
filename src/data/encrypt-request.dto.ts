import { ApiProperty } from "@nestjs/swagger";
import { IsString, MaxLength } from "class-validator";

export class EncryptRequestDto {
  @ApiProperty({
    description: "Text to encrypt",
    minLength: 0,
    maxLength: 2000,
    example: "Hello",
  })
  @IsString()
  @MaxLength(2000)
  payload!: string;
}
