import { AuthGuard } from '@/components/auth/auth-guard';
import { TransactionsModule } from '@/components/modules/transactions/transactions-module';

export default function TransactionsPage() {
  return (
    <AuthGuard>
      <TransactionsModule />
    </AuthGuard>
  );
}
