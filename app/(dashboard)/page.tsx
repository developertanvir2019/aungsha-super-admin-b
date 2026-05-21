import { AuthGuard } from '@/components/auth/auth-guard';
import { DashboardHomeModule } from '@/components/modules/dashboard/dashboard-home-module';

export default function DashboardPage() {
  return (
    <AuthGuard>
      <DashboardHomeModule />
    </AuthGuard>
  );
}
