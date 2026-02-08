import { createApi } from "@reduxjs/toolkit/query/react";
import baseQueryWithToken from "./baseQuery";
import { Task } from "../types/task.types";
import { CreateTaskDto } from "./dto/createTask.dto";




export const tasksApi = createApi({
    reducerPath: 'tasksApi',
    baseQuery: baseQueryWithToken,
    tagTypes: ['Task'],
    endpoints: (builder) => ({
        getTasks: builder.query<Task[], void>({
            query() {
                return {
                    url: '/task',
                    method: 'GET',
                }
            },
            providesTags: ['Task'],
        }),
        getTasksByBoard: builder.query<Task[], number>({
            query(boardId: number) {
                return {
                    url: `/task/by-board/${boardId}`,
                    method: 'GET',
                }
            },
            providesTags: (result) =>
                result
                    ? [...result.map(({ id }) => ({ type: 'Task' as const, id })), { type: 'Task', id: 'LIST' }]
                    : [{ type: 'Task', id: 'LIST' }],

        }),
        createTask: builder.mutation<Task, CreateTaskDto>({
            query(task: CreateTaskDto) {
                return {
                    url: '/task',
                    method: 'POST',
                    body: task,
                }
            },
            invalidatesTags: [{ type: 'Task', id: 'LIST' }],
        })
    })
})

export const { useCreateTaskMutation, useGetTasksQuery, useGetTasksByBoardQuery } = tasksApi
