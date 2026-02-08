import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsString } from "class-validator";

export class AssignUserOnBoardDto { 
    @ApiProperty({ example: '13', description: 'Board ID' })
    @IsString()
    @IsNotEmpty()
    boardId: string
}