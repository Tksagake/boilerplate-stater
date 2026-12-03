'use client';

import PageContainer from '@/components/layout/page-container';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function Page() {
  return (
    <PageContainer pageTitle='Billing & Plans' pageDescription='Connect a billing provider and define subscription entitlements for your application.'>
      <Card>
        <CardHeader>
          <CardTitle>Application-specific setup required</CardTitle>
          <CardDescription>This capability is not included in Supabase Auth itself.</CardDescription>
        </CardHeader>
        <CardContent className='text-muted-foreground text-sm'>
          Define the database schema, membership model, authorization policies, and any billing-provider integration for your application before enabling this feature.
        </CardContent>
      </Card>
    </PageContainer>
  );
}
