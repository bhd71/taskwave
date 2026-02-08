import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { SignUpDto } from './dto/sign-up.dto';
import { LoginDto } from './dto/login.dto';
import { ParseUserToken, UserTokenPayload } from 'src/shared/decorators/parse-user-token';
import { JwtAuthGuard } from '../../shared/guards/jwt-auth.guard';
import { Public } from '../../shared/decorators/public.decorator';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('signup')
  @Public()
  signup(@Body() body: SignUpDto) {
    return this.authService.signup(body);
  }

  @Post('login')
  @Public()
  login(@Body() body: LoginDto) {
    return this.authService.login(body);
  }

  @Get('user-token')
  @UseGuards(JwtAuthGuard)
  getUserByToken(@ParseUserToken() userToken: UserTokenPayload) {
    return this.authService.getUserByToken(userToken);
  }
}
