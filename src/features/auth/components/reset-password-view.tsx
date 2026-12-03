'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { createClient } from '@/lib/supabase/client';
import { InteractiveGridPattern } from './interactive-grid';

export default function ResetPasswordViewPage() {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isUpdated, setIsUpdated] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    if (password !== confirmPassword) {
      setError('The passwords do not match.');
      return;
    }
    setIsSubmitting(true);
    const supabase = createClient();
    const { error: updateError } = await supabase.auth.updateUser({ password });
    setIsSubmitting(false);
    if (updateError) {
      setError(updateError.message);
      return;
    }
    setIsUpdated(true);
  }

  if (isUpdated) {
    return (
      <main className='flex min-h-screen items-center justify-center p-6'>
        <div className='w-full max-w-md space-y-5 text-center'>
          <div className='mx-auto flex size-14 items-center justify-center rounded-full bg-primary/10 text-2xl text-primary'>✓</div>
          <div className='space-y-2'>
            <h1 className='text-2xl font-semibold tracking-tight'>Password updated</h1>
            <p className='text-muted-foreground text-sm'>Your password has been changed successfully. Sign in with your new password.</p>
          </div>
          <Link href='/auth/sign-in' className='inline-flex h-9 w-full items-center justify-center rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/80'>Continue to sign in</Link>
        </div>
      </main>
    );
  }

  return (
    <div className='relative flex min-h-screen flex-col items-center justify-center overflow-hidden md:grid lg:max-w-none lg:grid-cols-2 lg:px-0'>
      <div className='relative hidden h-full flex-col p-10 lg:flex'>
        <div className='absolute inset-0 bg-sidebar' />
        <div className='text-sidebar-foreground relative z-20 text-lg font-medium'>Secure your account</div>
        <InteractiveGridPattern className='mask-[radial-gradient(400px_circle_at_center,white,transparent)] inset-x-0 inset-y-[0%] h-full skew-y-12' />
        <p className='text-sidebar-foreground relative z-20 mt-auto text-lg'>Choose a new password you do not use elsewhere.</p>
      </div>
      <div className='flex min-h-screen items-center justify-center p-4 lg:min-h-0 lg:p-8'>
        <div className='w-full max-w-md space-y-6'>
          <div className='space-y-2 text-center'>
            <h1 className='text-2xl font-semibold tracking-tight'>Set a new password</h1>
            <p className='text-muted-foreground text-sm'>Your new password must be at least 8 characters long.</p>
          </div>
          <form onSubmit={handleSubmit} className='space-y-4'>
            <div className='space-y-2'><Label htmlFor='password'>New password</Label><Input id='password' type='password' autoComplete='new-password' minLength={8} required value={password} onChange={(event) => setPassword(event.target.value)} /></div>
            <div className='space-y-2'><Label htmlFor='confirmPassword'>Confirm new password</Label><Input id='confirmPassword' type='password' autoComplete='new-password' minLength={8} required value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} /></div>
            {error && <p role='alert' className='text-destructive text-sm'>{error}</p>}
            <Button type='submit' className='w-full' disabled={isSubmitting}>{isSubmitting ? 'Updating password…' : 'Update password'}</Button>
          </form>
          <p className='text-muted-foreground text-center text-sm'><Link href='/auth/sign-in' className='text-foreground underline underline-offset-4'>Return to sign in</Link></p>
        </div>
      </div>
    </div>
  );
}
