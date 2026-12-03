import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Email Confirmed',
  description: 'Your email address has been confirmed.'
};

export default function Page() {
  return (
    <main className='flex min-h-screen items-center justify-center p-6'>
      <div className='w-full max-w-md space-y-5 text-center'>
        <div className='mx-auto flex size-14 items-center justify-center rounded-full bg-primary/10 text-2xl text-primary'>✓</div>
        <div className='space-y-2'>
          <h1 className='text-2xl font-semibold tracking-tight'>Email confirmed</h1>
          <p className='text-muted-foreground text-sm'>Your email address is verified. You can now sign in and continue to your workspace.</p>
        </div>
        <Link href='/auth/sign-in' className='inline-flex h-9 w-full items-center justify-center rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/80'>Continue to sign in</Link>
      </div>
    </main>
  );
}
