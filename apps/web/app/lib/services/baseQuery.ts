import { fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import type { BaseQueryFn, FetchArgs, FetchBaseQueryError } from '@reduxjs/toolkit/query';
import { getFromLocalStorage } from '../utils';
import { logout } from '../features/authSlice';

const baseUrl = process.env.NEXT_PUBLIC_API_URL;

const baseQueryWithToken: BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError
> = async (args, api, extraOptions) => {
  const token = getFromLocalStorage('token');

  const fetchArgs: FetchArgs = typeof args === 'string' ? { url: args } : args;

  if (token) {
    fetchArgs.headers = {
      ...(fetchArgs.headers || {}),
      Authorization: `Bearer ${token}`,
    };
  }

  // Call the base query
  const baseQuery = fetchBaseQuery({ baseUrl });
  const result = await baseQuery(fetchArgs, api, extraOptions);

  if (result.error && 'data' in result.error) {
    const errorData = result.error.data as { statusCode?: number };
    if (errorData.statusCode === 401) {
      console.log('here')
      // Clear token from localStorage
      localStorage.removeItem('token');
      // Clear token from store
      api.dispatch(logout());
    }
  }

  return result;
};

export default baseQueryWithToken;
