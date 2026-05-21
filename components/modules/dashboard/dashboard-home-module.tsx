import { FinancialCards } from '@/components/dashboard/financial-cards';
import { ListPageShell } from '@/components/modules/common/list-page-shell';

export function DashboardHomeModule() {
  return (
    <ListPageShell title='Dashboard' description='Super admin analytics overview'>
      <FinancialCards />
    </ListPageShell>
  );
}
