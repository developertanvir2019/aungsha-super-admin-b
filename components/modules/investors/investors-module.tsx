'use client';

import { useState } from 'react';
import { DataTable, ColumnDef } from '@/components/tables/data-table';
import { ListPageShell } from '@/components/modules/common/list-page-shell';
import { Investor, useGetInvestorsQuery } from '@/features/investors/investors-api';

const dateFormatter = new Intl.DateTimeFormat('en-US', { month: 'short', day: '2-digit', year: 'numeric' });

export function InvestorsModule() {
  const [cursor, setCursor] = useState<string | null>(null);
  const { data, isLoading } = useGetInvestorsQuery({ cursor: cursor ?? undefined, take: 20 });

  const columns: ColumnDef<Investor>[] = [
    { accessorKey: 'full_name', header: 'Name', width: 'w-1/5' },
    { accessorKey: 'email_address', header: 'Email', width: 'w-1/4' },
    { accessorKey: 'phone_number', header: 'Phone', width: 'w-1/5' },
    { accessorKey: 'total_invested', header: 'Total Invested', width: 'w-1/5', cell: (value: number) => `৳${Number(value).toLocaleString('en-US')}` },
    { accessorKey: 'total_investments', header: 'Investments', width: 'w-1/6' },
    { accessorKey: 'created_at', header: 'Joined', width: 'w-1/5', cell: (value: string) => dateFormatter.format(new Date(value)) },
  ];

  return (
    <ListPageShell title='Investors' description='Manage and view all registered investors'>
      <DataTable
        data={data?.investors ?? []}
        columns={columns}
        isLoading={isLoading}
        pageInfo={data?.pageInfo}
        onPageChange={setCursor}
        totalCount={data?.totalCount ?? 0}
        emptyMessage='No investors found'
      />
    </ListPageShell>
  );
}
