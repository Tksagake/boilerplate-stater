import type { Metadata } from 'next';
import ResetPasswordViewPage from '@/features/auth/components/reset-password-view';

export const metadata: Metadata = {
  title: 'Reset Password',
  description: 'Choose a new password for your account.'
};

export default function Page() {
  return <ResetPasswordViewPage />;
}
