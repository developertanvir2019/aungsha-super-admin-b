'use client';

import { useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { DataTable, ColumnDef } from '@/components/tables/data-table';
import { ListPageShell } from '@/components/modules/common/list-page-shell';
import { Project, useGetProjectsQuery } from '@/features/projects/projects-api';

const dateFormatter = new Intl.DateTimeFormat('en-US', { month: 'short', day: '2-digit', year: 'numeric' });

export function ProjectsModule() {
  const [cursor, setCursor] = useState<string | null>(null);
  const { data, isLoading } = useGetProjectsQuery({ cursor: cursor ?? undefined, take: 20 });

  const columns: ColumnDef<Project>[] = [
    { accessorKey: 'title', header: 'Project Name', width: 'w-1/4' },
    { accessorKey: 'project_type', header: 'Type', width: 'w-1/6', cell: (value: string) => <Badge variant='outline'>{value}</Badge> },
    { accessorKey: 'location_label', header: 'Location', width: 'w-1/5' },
    { accessorKey: 'investor_count', header: 'Investors', width: 'w-1/6' },
    { accessorKey: 'total_invested', header: 'Total Invested', width: 'w-1/5', cell: (value: number) => `৳${Number(value).toLocaleString('en-US')}` },
    { accessorKey: 'listing_status', header: 'Status', width: 'w-1/6', cell: (value: string) => <Badge variant='secondary'>{value}</Badge> },
    { accessorKey: 'created_at', header: 'Created', width: 'w-1/5', cell: (value: string) => dateFormatter.format(new Date(value)) },
  ];

  return (
    <ListPageShell title='Projects' description='View all active and draft projects'>
      <DataTable
        data={data?.projects ?? []}
        columns={columns}
        isLoading={isLoading}
        pageInfo={data?.pageInfo}
        onPageChange={setCursor}
        totalCount={data?.totalCount ?? 0}
        emptyMessage='No projects found'
      />
    </ListPageShell>
  );
}
