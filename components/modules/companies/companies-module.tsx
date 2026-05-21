'use client';

import { useState } from 'react';
import { DataTable, ColumnDef } from '@/components/tables/data-table';
import { ListPageShell } from '@/components/modules/common/list-page-shell';
import { Company, useGetCompaniesQuery } from '@/features/companies/companies-api';

const dateFormatter = new Intl.DateTimeFormat('en-US', { month: 'short', day: '2-digit', year: 'numeric' });

export function CompaniesModule() {
  const [cursor, setCursor] = useState<string | null>(null);
  const { data, isLoading } = useGetCompaniesQuery({ cursor: cursor ?? undefined, take: 20 });

  const columns: ColumnDef<Company>[] = [
    { accessorKey: 'name', header: 'Company Name', width: 'w-1/4' },
    { accessorKey: 'email', header: 'Email', width: 'w-1/4' },
    { accessorKey: 'phone', header: 'Phone', width: 'w-1/5', cell: (value: string) => value || '-' },
    { accessorKey: 'listed_projects', header: 'Projects Listed', width: 'w-1/6' },
    { accessorKey: 'created_at', header: 'Joined', width: 'w-1/5', cell: (value: string) => dateFormatter.format(new Date(value)) },
  ];

  return (
    <ListPageShell title='Companies' description='Manage all registered companies and project managers'>
      <DataTable
        data={data?.companies ?? []}
        columns={columns}
        isLoading={isLoading}
        pageInfo={data?.pageInfo}
        onPageChange={setCursor}
        totalCount={data?.totalCount ?? 0}
        emptyMessage='No companies found'
      />
    </ListPageShell>
  );
}
