'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { createClient } from '@/lib/supabase/client';
import { InteractiveGridPattern } from './interactive-grid';

export default function ForgotPasswordViewPage() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    setMessage('');
    setIsSubmitting(true);
    const supabase = createClient();
    const { error: resetError } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/auth/callback?next=/auth/reset-password`
    });
    setIsSubmitting(false);
    if (resetError) {
      setError(resetError.message);
      return;
    }
    setMessage('If an account exists for that email, a password reset link is on its way.');
  }

  return (
    <div className='relative flex min-h-screen flex-col items-center justify-center overflow-hidden md:grid lg:max-w-none lg:grid-cols-2 lg:px-0'>
      <Link href='/auth/sign-in' className='absolute top-4 right-4 z-20 text-sm underline md:top-8 md:right-8'>Back to sign in</Link>
      <div className='relative hidden h-full flex-col p-10 lg:flex'>
        <div className='absolute inset-0 bg-sidebar' />
        <div className='text-sidebar-foreground relative z-20 text-lg font-medium'>Account recovery</div>
        <InteractiveGridPattern className='mask-[radial-gradient(400px_circle_at_center,white,transparent)] inset-x-0 inset-y-[0%] h-full skew-y-12' />
        <p className='text-sidebar-foreground relative z-20 mt-auto text-lg'>A secure link will help you get back into your workspace.</p>
      </div>
      <div className='flex min-h-screen items-center justify-center p-4 lg:min-h-0 lg:p-8'>
        <div className='w-full max-w-md space-y-6'>
          <div className='space-y-2 text-center'>
            <h1 className='text-2xl font-semibold tracking-tight'>Forgot your password?</h1>
            <p className='text-muted-foreground text-sm'>Enter the email address associated with your account.</p>
          </div>
          <form onSubmit={handleSubmit} className='space-y-4'>
            <div className='space-y-2'><Label htmlFor='email'>Email</Label><Input id='email' type='email' autoComplete='email' required value={email} onChange={(event) => setEmail(event.target.value)} /></div>
            {error && <p role='alert' className='text-destructive text-sm'>{error}</p>}
            {message && <p role='status' className='text-sm text-green-700'>{message}</p>}
            <Button type='submit' className='w-full' disabled={isSubmitting}>{isSubmitting ? 'Sending link…' : 'Send reset link'}</Button>
          </form>
          <p className='text-muted-foreground text-center text-sm'>Remembered it? <Link href='/auth/sign-in' className='text-foreground underline underline-offset-4'>Sign in</Link></p>
        </div>
      </div>
    </div>
  );
}
