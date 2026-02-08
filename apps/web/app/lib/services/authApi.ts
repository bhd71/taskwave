import { createApi } from '@reduxjs/toolkit/query/react';
import { AuthResponse, LoginRequest, SignUpRequest } from '../types';
import { setCredentials } from '../features/authSlice';
import { saveToLocalStorage } from '../utils';
import { User } from '../types/users';
import { setUser } from '../features/userSlice';
import type { BaseQueryFn, FetchArgs, FetchBaseQueryError } from '@reduxjs/toolkit/query';
import baseQueryWithToken from './baseQuery';

// Wrapper to prepend /auth to all requests
const authBaseQuery: BaseQueryFn<string | FetchArgs, unknown, FetchBaseQueryError> = async (
  args,
  api,
  extraOptions
) => {
  const adjustedArgs = typeof args === 'string' 
    ? `/auth${args}`
    : { ...args, url: `/auth${args.url}` };
  
  return baseQueryWithToken(adjustedArgs, api, extraOptions);
};

export const authApi = createApi({
  reducerPath: 'authApi',
  baseQuery: authBaseQuery,
  tagTypes: ['Auth'],
  endpoints: (builder) => ({
    signup: builder.mutation<AuthResponse, SignUpRequest>({
      query(credentials) {
        return {
          url: '/signup',
          method: 'POST',
          body: credentials,
        };
      },
      async onQueryStarted(arg, { dispatch, queryFulfilled }) {
        const { data } = await queryFulfilled;
        dispatch(setCredentials(data));
        saveToLocalStorage('token', data.access_token);
      },
    }),
    login: builder.mutation<AuthResponse, LoginRequest>({
      query(credentials) {
        return {
          url: '/login',
          method: 'POST',
          body: credentials,
        };
      },
      async onQueryStarted(arg, { dispatch, queryFulfilled }) {
        const { data } = await queryFulfilled;
        dispatch(setCredentials(data));
        saveToLocalStorage('token', data.access_token);
      },
    }),
    getUserByToken: builder.query<User, void>({
      query() {
        return {
          url: '/user-token',
          method: 'GET',
        };
      },
      async onQueryStarted(arg, { dispatch, queryFulfilled }) {
        try {
          const { data: user } = await queryFulfilled;
          dispatch(
            setUser({
              id: user?.id || null,
              name: user?.name || '',
              boards: user?.boards?.map(el=> ({...el.board})) || [],
            }),
          );
        } catch (error) {
          // Silently handle errors (401 when not authenticated is expected)
        }
      },
    }),
  }),
});

export const { useSignupMutation, useLoginMutation, useGetUserByTokenQuery } =
  authApi;
