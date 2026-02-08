import {IsString} from "class-validator";
import {ApiProperty} from "@nestjs/swagger";


export class CreateBoardDto {
    @ApiProperty({
        example: 'Board name',
        required: true,
    })
    @IsString()
    name: string;

    @ApiProperty({
        example: 'Description of the board',
        required: true,
    })
    @IsString()
    description: string;
}