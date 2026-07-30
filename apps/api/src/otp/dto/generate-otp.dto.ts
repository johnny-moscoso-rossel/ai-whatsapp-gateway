import {
  IsNotEmpty,
  IsOptional,
  IsString,
  Length,
  Matches,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class GenerateOtpDto {
  @ApiProperty({
    description: 'Phone number in E.164 format',
    example: '+51987654321',
  })
  @IsString()
  @IsNotEmpty()
  @Matches(/^\+[1-9]\d{7,14}$/, {
    message: 'phone must be a valid E.164 phone number',
  })
  phone!: string;

  @ApiPropertyOptional({
    description: 'Optional purpose or channel identifier',
    example: 'login',
  })
  @IsOptional()
  @IsString()
  @Length(2, 50)
  purpose?: string;
}
