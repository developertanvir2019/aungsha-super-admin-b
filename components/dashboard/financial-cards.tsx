'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { TrendingUp, TrendingDown, DollarSign, Wallet, PieChart } from 'lucide-react';
import { useGetFinancialSummaryQuery } from '@/features/dashboard/dashboard-api';
import { getAccessToken } from '@/lib/api-client';

interface CardMetric {
  title: string;
  value: number;
  icon: React.ReactNode;
  trend?: 'up' | 'down' | 'neutral';
  trendValue?: string;
  bgColor: string;
}

/**
 * Financial Summary Cards Component
 * Displays 3 main metrics + 1 placeholder card for design consistency
 * - Total Amount (investments)
 * - Total Withdrawals
 * - Cash in Hand
 * - Active Projects (placeholder/demo)
 */
export function FinancialCards() {
  const hasToken = typeof window !== 'undefined' && Boolean(getAccessToken());
  const { data, isLoading, error } = useGetFinancialSummaryQuery(undefined, {
    skip: !hasToken,
  });

  const cards: CardMetric[] = [
    {
      title: 'Total Invested',
      value: data?.total_amount ?? 0,
      icon: <DollarSign className='w-5 h-5' />,
      trend: 'up',
      trendValue: '+12.5%',
      bgColor: 'bg-blue-50 dark:bg-blue-950',
    },
    {
      title: 'Total Withdrawn',
      value: data?.total_withdraw ?? 0,
      icon: <TrendingDown className='w-5 h-5' />,
      trend: 'down',
      trendValue: '-2.3%',
      bgColor: 'bg-orange-50 dark:bg-orange-950',
    },
    {
      title: 'Cash in Hand',
      value: data?.cash_in_hand ?? 0,
      icon: <Wallet className='w-5 h-5' />,
      trend: 'up',
      trendValue: '+5.2%',
      bgColor: 'bg-green-50 dark:bg-green-950',
    },
    {
      title: 'Active Projects',
      value: 24,
      icon: <PieChart className='w-5 h-5' />,
      trend: 'neutral',
      bgColor: 'bg-purple-50 dark:bg-purple-950',
    },
  ];

  if (error) {
    return (
      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4'>
        {cards.map((card) => (
          <Card key={card.title} className='bg-destructive/10'>
            <CardHeader className='pb-2'>
              <CardTitle className='text-sm font-medium text-destructive'>Error</CardTitle>
            </CardHeader>
            <CardContent>
              <p className='text-xs text-muted-foreground'>Failed to load data</p>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  return (
    <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4'>
      {cards.map((card) => (
        <Card key={card.title}>
          <CardHeader className={`pb-3 rounded-t-lg ${card.bgColor}`}>
            <div className='flex items-center justify-between'>
              <CardTitle className='text-sm font-medium text-foreground'>{card.title}</CardTitle>
              <div className='text-muted-foreground'>{card.icon}</div>
            </div>
          </CardHeader>
          <CardContent className='pt-4'>
            {isLoading ? (
              <div className='space-y-2'>
                <Skeleton className='h-7 w-24' />
                <Skeleton className='h-4 w-16' />
              </div>
            ) : (
              <>
                <div className='text-2xl font-bold text-foreground'>
                  {card.value >= 1000000
                    ? `৳${(card.value / 1000000).toFixed(2)}M`
                    : card.value >= 1000
                    ? `৳${(card.value / 1000).toFixed(1)}K`
                    : `৳${card.value.toFixed(0)}`}
                </div>
                {card.trendValue && (
                  <div className='flex items-center gap-1 mt-2'>
                    {card.trend === 'up' && (
                      <TrendingUp className='w-4 h-4 text-green-600' />
                    )}
                    {card.trend === 'down' && (
                      <TrendingDown className='w-4 h-4 text-red-600' />
                    )}
                    <span className={`text-xs font-medium ${
                      card.trend === 'up' ? 'text-green-600' : card.trend === 'down' ? 'text-red-600' : 'text-muted-foreground'
                    }`}>
                      {card.trendValue}
                    </span>
                  </div>
                )}
              </>
            )}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
