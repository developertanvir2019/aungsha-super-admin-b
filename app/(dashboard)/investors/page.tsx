import { AuthGuard } from '@/components/auth/auth-guard';
import { InvestorsModule } from '@/components/modules/investors/investors-module';

export default function InvestorsPage() {
  return (
    <AuthGuard>
      <InvestorsModule />
    </AuthGuard>
  );
}
