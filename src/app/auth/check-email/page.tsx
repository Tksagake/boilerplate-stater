import type { Metadata } from 'next';
import CheckEmailViewPage from '@/features/auth/components/check-email-view';

export const metadata: Metadata = {
  title: 'Confirm Your Email',
  description: 'Check your inbox to confirm your email address.'
};

export default async function Page({
  searchParams
}: {
  searchParams: Promise<{ email?: string }>;
}) {
  const { email = '' } = await searchParams;
  return <CheckEmailViewPage email={email} />;
}
