import { Body, Controller, HttpCode, HttpStatus, Post } from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger';
import { GenerateOtpDto } from './dto/generate-otp.dto.js';
import { VerifyOtpDto } from './dto/verify-otp.dto.js';
import { OtpService } from './otp.service.js';

@ApiTags('otp')
@Controller('otp')
export class OtpController {
  constructor(private readonly otpService: OtpService) {}

  @Post('generate')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Generate an OTP for a phone number' })
  @ApiOkResponse({
    description: 'OTP generated successfully',
    schema: {
      type: 'object',
      properties: {
        message: {
          type: 'string',
          example: 'OTP generation not implemented yet',
        },
        phone: { type: 'string', example: '+51987654321' },
      },
    },
  })
  @ApiBadRequestResponse({ description: 'Invalid request payload' })
  generate(@Body() dto: GenerateOtpDto) {
    return this.otpService.generate(dto);
  }

  @Post('verify')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Verify an OTP code' })
  @ApiOkResponse({
    description: 'OTP verified successfully',
    schema: {
      type: 'object',
      properties: {
        message: {
          type: 'string',
          example: 'OTP verification not implemented yet',
        },
        phone: { type: 'string', example: '+51987654321' },
      },
    },
  })
  @ApiBadRequestResponse({ description: 'Invalid request payload' })
  verify(@Body() dto: VerifyOtpDto) {
    return this.otpService.verify(dto);
  }
}
