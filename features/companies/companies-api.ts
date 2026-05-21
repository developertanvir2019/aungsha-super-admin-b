import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQueryWithReauth } from '@/lib/base-api';

export interface Company {
  id: string;
  name: string;
  email: string;
  phone: string;
  created_at: string;
  listed_projects: number;
}

export interface CompaniesListResponse {
  status_code: number;
  message: string;
  edges: Array<{
    node: string;
    data: Company;
  }>;
  page_info: {
    end_cursor: string | null;
    has_next_page: boolean;
  };
  total_count: number;
}

export interface CompaniesQueryParams {
  cursor?: string;
  take?: number;
}

export const companiesApi = createApi({
  reducerPath: 'companiesApi',
  baseQuery: baseQueryWithReauth,
  tagTypes: ['Companies'],
  endpoints: (builder) => ({
    getCompanies: builder.query<
      {
        companies: Company[];
        pageInfo: any;
        totalCount: number;
      },
      CompaniesQueryParams
    >({
      query: ({ cursor, take = 20 }) => {
        const params = new URLSearchParams();
        if (cursor) params.append('cursor', cursor);
        if (take) params.append('take', take.toString());
        return `/super-admin/companies?${params.toString()}`;
      },
      transformResponse: (response: CompaniesListResponse) => ({
        companies: response.edges.map((edge) => edge.data),
        pageInfo: response.page_info,
        totalCount: response.total_count,
      }),
      providesTags: ['Companies'],
    }),
  }),
});

export const { useGetCompaniesQuery } = companiesApi;
