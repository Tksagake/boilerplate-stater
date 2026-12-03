'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { createClient } from '@/lib/supabase/client';

export default function CheckEmailViewPage({ email: initialEmail }: { email: string }) {
  const [email, setEmail] = useState(initialEmail);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleResend(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    setMessage('');
    setIsSubmitting(true);
    const supabase = createClient();
    const { error: resendError } = await supabase.auth.resend({ type: 'signup', email });
    setIsSubmitting(false);
    if (resendError) {
      setError(resendError.message);
      return;
    }
    setMessage('A new confirmation email has been sent. Check your inbox.');
  }

  return (
    <main className='flex min-h-screen items-center justify-center p-6'>
      <div className='w-full max-w-md space-y-6'>
        <div className='mx-auto flex size-14 items-center justify-center rounded-full bg-primary/10 text-2xl text-primary'>✉</div>
        <div className='space-y-2 text-center'>
          <h1 className='text-2xl font-semibold tracking-tight'>Check your email</h1>
          <p className='text-muted-foreground text-sm'>We sent a confirmation link to your email address. Open it to verify your account and finish signing up.</p>
        </div>
        <form onSubmit={handleResend} className='space-y-3'>
          <div className='space-y-2'><Label htmlFor='email'>Email address</Label><Input id='email' type='email' autoComplete='email' required value={email} onChange={(event) => setEmail(event.target.value)} /></div>
          {error && <p role='alert' className='text-destructive text-sm'>{error}</p>}
          {message && <p role='status' className='text-sm text-green-700'>{message}</p>}
          <Button type='submit' className='w-full' disabled={isSubmitting}>{isSubmitting ? 'Sending…' : 'Resend confirmation email'}</Button>
        </form>
        <p className='text-muted-foreground text-center text-sm'>Already confirmed? <Link href='/auth/sign-in' className='text-foreground underline underline-offset-4'>Sign in</Link></p>
      </div>
    </main>
  );
}
