import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQueryWithReauth } from '@/lib/base-api';

export interface Transaction {
  id: string;
  user_id: string;
  full_name: string;
  email_address: string;
  transaction_type: string;
  amount: number;
  balance_after: number;
  description: string;
  reference_code: string;
  created_at: string;
  related_reservation_id: string | null;
  listing_id: string;
  listing_title: string | null;
}

export interface TransactionsListResponse {
  status_code: number;
  message: string;
  edges: Array<{
    node: string;
    data: Transaction;
  }>;
  page_info: {
    end_cursor: string | null;
    has_next_page: boolean;
  };
  total_count: number;
}

export interface TransactionsQueryParams {
  cursor?: string;
  take?: number;
}

export const transactionsApi = createApi({
  reducerPath: 'transactionsApi',
  baseQuery: baseQueryWithReauth,
  tagTypes: ['Transactions'],
  endpoints: (builder) => ({
    getTransactions: builder.query<
      {
        transactions: Transaction[];
        pageInfo: any;
        totalCount: number;
      },
      TransactionsQueryParams
    >({
      query: ({ cursor, take = 20 }) => {
        const params = new URLSearchParams();
        if (cursor) params.append('cursor', cursor);
        if (take) params.append('take', take.toString());
        return `/super-admin/investor-transactions?${params.toString()}`;
      },
      transformResponse: (response: TransactionsListResponse) => ({
        transactions: response.edges.map((edge) => edge.data),
        pageInfo: response.page_info,
        totalCount: response.total_count,
      }),
      providesTags: ['Transactions'],
    }),
  }),
});

export const { useGetTransactionsQuery } = transactionsApi;
