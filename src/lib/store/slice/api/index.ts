import { LOGIN_PAGE_URL } from "@/constants/urls";
import type {
  BaseQueryFn,
  FetchArgs,
  FetchBaseQueryError,
} from "@reduxjs/toolkit/query/react";

import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { stringify } from "query-string";

const baseQueryWithRedirect: BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError
> = async (args, api, extraOptions) => {
  const baseQuery = fetchBaseQuery({
    baseUrl: "/api/v1",
    paramsSerializer: (params) => {
      return stringify(params, { arrayFormat: "comma" });
    },
  });
  const result = await baseQuery(args, api, extraOptions);

  if (
    result.error &&
    result.error.status === 401 &&
    api.endpoint !== "signIn"
  ) {
    window.location.assign(LOGIN_PAGE_URL);
  }

  return result;
};

const cleanParams = <T extends object>(params: T): Partial<T> => {
  return Object.fromEntries(
    Object.entries(params).filter(([, value]) => value != null && value !== "")
  ) as Partial<T>;
};

export const apiSlice = createApi({
  reducerPath: "api",
  baseQuery: baseQueryWithRedirect,
  tagTypes: [],
  endpoints: (builder) => ({}),
});

export const {} = apiSlice;
