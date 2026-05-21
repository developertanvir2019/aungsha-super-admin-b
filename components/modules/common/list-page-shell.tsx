import { ReactNode } from 'react';

interface ListPageShellProps {
  title: string;
  description: string;
  children: ReactNode;
}

export function ListPageShell({ title, description, children }: ListPageShellProps) {
  return (
    <div className='flex flex-1 flex-col'>
      <div className='@container/main flex flex-1 flex-col gap-2'>
        <div className='flex flex-col gap-4 py-4 md:gap-6 md:py-6 px-4 lg:px-6'>
          <div>
            <h1 className='text-2xl font-bold text-foreground'>{title}</h1>
            <p className='text-sm text-muted-foreground'>{description}</p>
          </div>
          {children}
        </div>
      </div>
    </div>
  );
}
