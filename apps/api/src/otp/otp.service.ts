import { Injectable } from '@nestjs/common';
import { GenerateOtpDto } from './dto/generate-otp.dto.js';
import { VerifyOtpDto } from './dto/verify-otp.dto.js';

@Injectable()
export class OtpService {
  generate(dto: GenerateOtpDto) {
    // TODO: implement OTP generation logic
    return {
      message: 'OTP generation not implemented yet',
      phone: dto.phone,
    };
  }

  verify(dto: VerifyOtpDto) {
    // TODO: implement OTP verification logic
    return {
      message: 'OTP verification not implemented yet',
      phone: dto.phone,
    };
  }
}
