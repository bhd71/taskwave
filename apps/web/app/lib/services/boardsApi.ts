import { createApi } from "@reduxjs/toolkit/query/react";
import baseQueryWithToken from "./baseQuery";
import { Board } from "../types";
import { CreateBoardDto } from "./dto/createBoard.dto";




export const boardsApi = createApi({
    reducerPath: 'boardsApi',
    baseQuery: baseQueryWithToken,
    tagTypes: ['Board'],
    endpoints: (builder) => ({
        getBoards: builder.query<Board[], void>({
            query() {
                return {
                    url: '/board',
                    method: 'GET',
                }
            }
        }),
        createBoard: builder.mutation<Board, CreateBoardDto>({
            query(board: CreateBoardDto) {
                return {
                    url: '/board',
                    method: 'POST',
                    body: board,
                }
            }
        })
    })
})

export const { useCreateBoardMutation, useGetBoardsQuery } = boardsApi