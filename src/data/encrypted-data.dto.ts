import { ApiProperty } from "@nestjs/swagger";

export class EncryptedDataDto {
  @ApiProperty({
    description: "AES key encrypted with the RSA private key (base64)",
    example:
      "sFfh2qsfwAZ8qJRd0TLs6nHtsurWlf5pa6ZPpd/H3PHD0sn7ufuP/oMbpW7BnT7bM3cC/IiVyHArm+6cqjY/3EAmjn7gOuhuTyIjd463aY3pbOP9Y6BuapxcHYYGvLQuf2fXorfl4/aCLKn6pCG/ZWN15lLIQaGyVK88PH+kye6eA52PsaW8anosMT1HqMV2Lj2DHtnneZcPKilejxzloU3aS4i3XyKz8DJZzfKC5roFWUVjyQyaFkH+Ixe+44CCH6kcL2jvJIv9CyyjkKDkwuR5himE3cp1xBdBE1TFgFOqpl9QUr7fSSIgRhpD8rKuPhK0vBVYnswyNn4U8LlIZA==",
  })
  data1!: string;

  @ApiProperty({
    description:
      "Payload encrypted with AES-256-CBC (base64 of IV + ciphertext)",
    example: "B1XW/wFHdrUm2O21N5AHhV2H1urEnLzwSMQZyP5ll3I=",
  })
  data2!: string;
}
