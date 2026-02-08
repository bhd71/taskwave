import { ApiProperty } from "@nestjs/swagger";
import { IsEnum, IsInt, IsOptional, IsString } from "class-validator";
import { TaskPriority, TaskStatus } from "src/shared/enums";


export class CreateTaskDto {
    @ApiProperty({ example: 'Implement authentication module' })
    @IsString()
    name: string;

    @ApiProperty({ example: 'Create login, registration, and password reset functionalities.' })
    @IsString()
    description: string;
    
    @ApiProperty({ example: TaskPriority.HIGH, enum: TaskPriority })
    @IsEnum(TaskPriority)
    priority: TaskPriority;

    @ApiProperty({ example: TaskStatus.TO_DO, enum: TaskStatus })
    @IsEnum(TaskStatus)
    status: TaskStatus;

    @ApiProperty({ example: 1, description: 'ID of the board the task belongs to' })
    @IsInt()
    boardId: number;

    @ApiProperty({ example: 2, description: 'ID of the user assigned to the task', required: false })
    @IsInt()
    @IsOptional()
    assignedUserId?: number;
}