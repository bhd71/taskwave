import { configureStore } from '@reduxjs/toolkit'
import {boardsApi} from "@/app/lib/services/boardsApi";
import {authApi} from "@/app/lib/services/authApi";
import {tasksApi} from "@/app/lib/services/tasksApi";
import authReducer from "@/app/lib/features/authSlice";
import userReducer from "@/app/lib/features/userSlice";
import selectedBoardReducer from "@/app/lib/features/selectedBoardSlice";

export const makeStore = () => {
    return configureStore({
        reducer: {
            auth: authReducer,
            user: userReducer,
            selectedBoard: selectedBoardReducer,
            [authApi.reducerPath]: authApi.reducer,
            [boardsApi.reducerPath]: boardsApi.reducer,
            [tasksApi.reducerPath]: tasksApi.reducer,
        },
        middleware: (getDefaultMiddleware) =>
            getDefaultMiddleware()
                .concat(authApi.middleware)
                .concat(boardsApi.middleware)
                .concat(tasksApi.middleware),
    })
}

// Infer the type of makeStore
export type AppStore = ReturnType<typeof makeStore>
// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<AppStore['getState']>
export type AppDispatch = AppStore['dispatch']