import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQueryWithReauth } from '@/lib/base-api';

export interface Investor {
  id: string;
  full_name: string;
  email_address: string;
  phone_number: string;
  is_active: boolean;
  created_at: string;
  total_invested: number;
  total_investments: number;
}

export interface InvestorsListResponse {
  status_code: number;
  message: string;
  edges: Array<{
    node: string;
    data: Investor;
  }>;
  page_info: {
    end_cursor: string | null;
    has_next_page: boolean;
  };
  total_count: number;
}

export interface InvestorsQueryParams {
  cursor?: string;
  take?: number;
}

export const investorsApi = createApi({
  reducerPath: 'investorsApi',
  baseQuery: baseQueryWithReauth,
  tagTypes: ['Investors'],
  endpoints: (builder) => ({
    getInvestors: builder.query<
      {
        investors: Investor[];
        pageInfo: any;
        totalCount: number;
      },
      InvestorsQueryParams
    >({
      query: ({ cursor, take = 20 }) => {
        const params = new URLSearchParams();
        if (cursor) params.append('cursor', cursor);
        if (take) params.append('take', take.toString());
        return `/super-admin/investors?${params.toString()}`;
      },
      transformResponse: (response: InvestorsListResponse) => ({
        investors: response.edges.map((edge) => edge.data),
        pageInfo: response.page_info,
        totalCount: response.total_count,
      }),
      providesTags: ['Investors'],
    }),
  }),
});

export const { useGetInvestorsQuery } = investorsApi;
