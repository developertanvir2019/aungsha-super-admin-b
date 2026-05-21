'use client';

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight, Loader2 } from 'lucide-react';
import { useState } from 'react';

export interface ColumnDef<T> {
  accessorKey: keyof T;
  header: string;
  cell?: (value: any, row: T) => React.ReactNode;
  width?: string;
}

interface DataTableProps<T> {
  data: T[];
  columns: ColumnDef<T>[];
  isLoading?: boolean;
  pageInfo?: {
    end_cursor: string | null;
    has_next_page: boolean;
  };
  onPageChange?: (cursor: string | null) => void;
  totalCount?: number;
  emptyMessage?: string;
}

/**
 * Reusable Data Table Component
 * Supports:
 * - Flexible column definitions
 * - Cursor-based pagination
 * - Loading states
 * - Custom cell rendering
 */
export function DataTable<T extends { id: string }>({
  data,
  columns,
  isLoading = false,
  pageInfo,
  onPageChange,
  totalCount = 0,
  emptyMessage = 'No data available',
}: DataTableProps<T>) {
  const [currentCursor, setCurrentCursor] = useState<string | null>(null);

  const handleNextPage = () => {
    if (pageInfo?.has_next_page && pageInfo?.end_cursor) {
      setCurrentCursor(pageInfo.end_cursor);
      onPageChange?.(pageInfo.end_cursor);
    }
  };

  const handlePreviousPage = () => {
    setCurrentCursor(null);
    onPageChange?.(null);
  };

  return (
    <div className='space-y-4'>
      {/* Header with total count */}
      <div className='flex items-center justify-between'>
        <div className='text-sm text-muted-foreground'>
          Total: <span className='font-semibold text-foreground'>{totalCount}</span> items
        </div>
      </div>

      {/* Table */}
      <div className='border rounded-lg overflow-hidden'>
        <Table>
          <TableHeader className='bg-muted'>
            <TableRow>
              {columns.map((column) => (
                <TableHead key={String(column.accessorKey)} className={column.width}>
                  {column.header}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              <TableRow>
                <TableCell colSpan={columns.length} className='text-center py-8'>
                  <div className='flex items-center justify-center gap-2'>
                    <Loader2 className='w-4 h-4 animate-spin' />
                    <span>Loading...</span>
                  </div>
                </TableCell>
              </TableRow>
            ) : data.length === 0 ? (
              <TableRow>
                <TableCell colSpan={columns.length} className='text-center py-8 text-muted-foreground'>
                  {emptyMessage}
                </TableCell>
              </TableRow>
            ) : (
              data.map((row) => (
                <TableRow key={row.id} className='hover:bg-muted/50 transition-colors'>
                  {columns.map((column) => (
                    <TableCell key={`${row.id}-${String(column.accessorKey)}`}>
                      {column.cell
                        ? column.cell(row[column.accessorKey], row)
                        : String(row[column.accessorKey] ?? '')}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      {/* Pagination controls */}
      {pageInfo && (
        <div className='flex items-center justify-between'>
          <div className='text-sm text-muted-foreground'>
            Page {currentCursor ? '2+' : '1'}
          </div>
          <div className='flex gap-2'>
            <Button
              size='sm'
              variant='outline'
              onClick={handlePreviousPage}
              disabled={!currentCursor || isLoading}
            >
              <ChevronLeft className='w-4 h-4 mr-1' />
              Previous
            </Button>
            <Button
              size='sm'
              variant='outline'
              onClick={handleNextPage}
              disabled={!pageInfo.has_next_page || isLoading}
            >
              Next
              <ChevronRight className='w-4 h-4 ml-1' />
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
