import type { Metadata } from 'next';
import ForgotPasswordViewPage from '@/features/auth/components/forgot-password-view';

export const metadata: Metadata = {
  title: 'Forgot Password',
  description: 'Request a secure password reset link.'
};

export default function Page() {
  return <ForgotPasswordViewPage />;
}
