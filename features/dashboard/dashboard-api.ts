import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQueryWithReauth } from '@/lib/base-api';

export interface FinancialSummary {
  total_amount: number;
  total_withdraw: number;
  cash_in_hand: number;
}

export interface FinancialSummaryResponse {
  status_code: number;
  message: string;
  edge: {
    node: string;
    data: FinancialSummary;
  };
}

export const dashboardApi = createApi({
  reducerPath: 'dashboardApi',
  baseQuery: baseQueryWithReauth,
  tagTypes: ['FinancialSummary'],
  endpoints: (builder) => ({
    getFinancialSummary: builder.query<FinancialSummary, void>({
      query: () => '/super-admin/analytics/financial-summary',
      transformResponse: (response: FinancialSummaryResponse) => response.edge.data,
      providesTags: ['FinancialSummary'],
    }),
  }),
});

export const { useGetFinancialSummaryQuery } = dashboardApi;
