import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsString, MaxLength } from "class-validator";

export class DecryptRequestDto {
  @ApiProperty({
    description: "Encrypted Data1",
    example:
      "UFtcIOmk/a282oxzog7+nJM18aLkml1hdPa72SnHdThGr+Ng7fejJt97SQXf1Oxz5wDiebNsD5kH0/cF0oCGUhySDrJQtYVpDvqKcueztz8NUoGRKb/UKHzNsFT2ukcIrR3b30EN6tma3gL7QmGcLu7UfDZHQp1uK4mmUhqskPZWKdQXoPFoEGn8FXC3eiKEjpQJKbsEIsbqspYIwnGEulTc7sI2g3Il2neZ7a0QRr+77TvOAuyKqHCow3fNJj3nyuLybQk3Cqw3lNHgrDYxZiWgTmujq2PET9lHzop0km4KkOWzl+ReZckxj5xksCLd+tt3sZ9aBeWK3Q6pi4SLpg==",
  })
  @IsString()
  @IsNotEmpty()
  data1!: string;

  @ApiProperty({
    description: "Encrypted Data2",
    example: "Vtaf/JH1VegoyMR4H2Sb0WNSHxiS1BSHCV9kc146/V0=",
  })
  @IsString()
  @IsNotEmpty()
  data2!: string;
}
