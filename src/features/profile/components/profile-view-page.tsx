'use client';

import PageContainer from '@/components/layout/page-container';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useCurrentUser } from '@/features/auth/hooks/use-current-user';

export default function ProfileViewPage() {
  const { user, isLoading } = useCurrentUser();
  const fullName = user?.user_metadata?.full_name || 'Not provided';
  return (
    <PageContainer pageTitle='Profile' pageDescription='View your account details.' isLoading={isLoading}>
      <Card>
        <CardHeader><CardTitle>Account information</CardTitle></CardHeader>
        <CardContent className='space-y-3 text-sm'>
          <div><span className='text-muted-foreground'>Name:</span> {fullName}</div>
          <div><span className='text-muted-foreground'>Email:</span> {user?.email || '—'}</div>
          <div><span className='text-muted-foreground'>User ID:</span> <span className='font-mono'>{user?.id || '—'}</span></div>
          <p className='text-muted-foreground pt-2'>Extend this page with application-specific profile fields and update policies.</p>
        </CardContent>
      </Card>
    </PageContainer>
  );
}
