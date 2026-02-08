import { Board } from "./board.types";

export interface UserBoard {
  userId: number;
  boardId: number;
  board: Board;
}

export interface User {
  id: number;
  name: string;
  boards?: UserBoard[];
}

export interface CreateUserDto {
  name: string;
  password: string;
}

export interface AssignUserOnBoardDto {
  boardId: string;
}
