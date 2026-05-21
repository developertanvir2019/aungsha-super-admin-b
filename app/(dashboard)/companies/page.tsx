import { AuthGuard } from '@/components/auth/auth-guard';
import { CompaniesModule } from '@/components/modules/companies/companies-module';

export default function CompaniesPage() {
  return (
    <AuthGuard>
      <CompaniesModule />
    </AuthGuard>
  );
}
