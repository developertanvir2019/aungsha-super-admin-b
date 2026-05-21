import { AuthGuard } from '@/components/auth/auth-guard';
import { ProjectsModule } from '@/components/modules/projects/projects-module';

export default function ProjectsPage() {
  return (
    <AuthGuard>
      <ProjectsModule />
    </AuthGuard>
  );
}
