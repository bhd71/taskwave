import { HttpException, Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { compare, hash } from 'bcryptjs';
import { UsersService } from '../users/users.service';
import { LoginDto, SignUpDto } from './dto';
import { eq } from 'drizzle-orm';
import { users } from 'src/db/schema/user';
import { UserTokenPayload } from 'src/shared/decorators/parse-user-token';


@Injectable()
export class AuthService {
	constructor(
		private readonly usersService: UsersService,
		private readonly jwtService: JwtService,
	) {}

	async signup(body: SignUpDto) {
        const {password, username} = body

		const hashedPassword = await this.hashPassword(password);

		const [created] = await this.usersService.createUser({ name: username, password: hashedPassword });
		const userId = (created as { insertId?: number; id?: number } | undefined)?.insertId ?? created?.id;

		if (!userId) {
			throw new Error('Failed to create user');
		}

		const token = await this.jwtService.signAsync({ sub: userId, username });
		return { access_token: token, userId };
	}

	async login(body: LoginDto) {
		const { password, username} = body
		const user = await this.usersService.getUserBy(eq(users.name, username));
		if (!user) {
			throw new HttpException('User not found', 404);
		}
		const isPasswordValid = await this.comparePasswords(password, user.password);

		if (!isPasswordValid) {
			throw new HttpException('Invalid password', 401);
		}

		const token = await this.jwtService.signAsync({ sub: user.id, username });
		return { access_token: token, userId: user.id };
	}
	async getUserByToken(userToken: UserTokenPayload) {
		return this.usersService.getUserBy(eq(users.name, userToken.username));
	}


	private async hashPassword(password: string): Promise<string> {
		return hash(password, 10);
	}

	private async comparePasswords(
		password: string,
		hashedPassword: string,
	): Promise<boolean> {
		return await compare(password, hashedPassword);
	}
}
