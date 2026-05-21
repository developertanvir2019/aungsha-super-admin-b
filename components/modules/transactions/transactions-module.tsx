'use client';

import { useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { DataTable, ColumnDef } from '@/components/tables/data-table';
import { ListPageShell } from '@/components/modules/common/list-page-shell';
import { Transaction, useGetTransactionsQuery } from '@/features/transactions/transactions-api';

const dateFormatter = new Intl.DateTimeFormat('en-US', {
  month: 'short', day: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit',
});

export function TransactionsModule() {
  const [cursor, setCursor] = useState<string | null>(null);
  const { data, isLoading } = useGetTransactionsQuery({ cursor: cursor ?? undefined, take: 20 });

  const columns: ColumnDef<Transaction>[] = [
    { accessorKey: 'full_name', header: 'Investor', width: 'w-1/5' },
    { accessorKey: 'email_address', header: 'Email', width: 'w-1/4' },
    { accessorKey: 'transaction_type', header: 'Type', width: 'w-1/6', cell: (value: string) => <Badge variant='outline'>{value.replaceAll('_', ' ')}</Badge> },
    { accessorKey: 'amount', header: 'Amount', width: 'w-1/5', cell: (value: number) => `৳${Number(value).toLocaleString('en-US')}` },
    { accessorKey: 'balance_after', header: 'Balance After', width: 'w-1/5', cell: (value: number) => `৳${Number(value).toLocaleString('en-US')}` },
    { accessorKey: 'listing_title', header: 'Related Project', width: 'w-1/5', cell: (value: string | null) => value || '-' },
    { accessorKey: 'created_at', header: 'Date', width: 'w-1/5', cell: (value: string) => dateFormatter.format(new Date(value)) },
  ];

  return (
    <ListPageShell title='Investor Transactions' description='View all investor wallet transactions and activities'>
      <DataTable
        data={data?.transactions ?? []}
        columns={columns}
        isLoading={isLoading}
        pageInfo={data?.pageInfo}
        onPageChange={setCursor}
        totalCount={data?.totalCount ?? 0}
        emptyMessage='No transactions found'
      />
    </ListPageShell>
  );
}
