import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsString } from "class-validator";


export class CreateUserDto {
    @ApiProperty({ example: 'john doe', description: 'The username of the user' })
    @IsString()
    @IsNotEmpty()
    name: string;

    @ApiProperty({ example: 'StrongP@ssw0rd', description: 'The password of the user' })
    @IsString()
    @IsNotEmpty()
    password: string;
}