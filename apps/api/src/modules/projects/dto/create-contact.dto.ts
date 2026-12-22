import { ApiProperty } from '@nestjs/swagger'
import { IsEmail, IsNotEmpty, IsString, MaxLength } from 'class-validator'

export class CreateContactDto {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  name!: string

  @ApiProperty()
  @IsEmail()
  @MaxLength(254)
  email!: string

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  @MaxLength(5000)
  message!: string
}
