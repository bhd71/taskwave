import { createApi } from "@reduxjs/toolkit/query/react";
import { AssignUserOnBoardDto, CreateUserDto, User } from "../types/users";
import baseQueryWithToken from "./baseQuery";

export const usersApi = createApi({
    reducerPath: 'usersApi',
    baseQuery: baseQueryWithToken,
    tagTypes: ['User'],
    endpoints: (builder) => ({
        getUser: builder.query<User, number>({
            query(id: number) {
                return {
                    url: `/users/${id}`,
                    method: 'GET',
                }
            }
        }),
        createUser: builder.mutation<User, CreateUserDto>({
            query(userData: CreateUserDto) {
                return {
                    url: '/users',
                    method: 'POST',
                    body: userData,
                }
            }
        }),
        assignUserToBoard: builder.mutation<void, { userId: string } & AssignUserOnBoardDto>({
            query({ userId, boardId }) {
                return {
                    url: `/users/${userId}`,
                    method: 'POST',
                    body: { boardId },
                }
            }
        })
    })
})

export const { useGetUserQuery, useCreateUserMutation, useAssignUserToBoardMutation } = usersApi
