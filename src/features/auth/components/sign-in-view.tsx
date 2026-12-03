'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { createClient } from '@/lib/supabase/client';
import { InteractiveGridPattern } from './interactive-grid';

export default function SignInViewPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    setIsSubmitting(true);
    const supabase = createClient();
    const { error: signInError } = await supabase.auth.signInWithPassword({ email, password });
    setIsSubmitting(false);
    if (signInError) {
      setError(signInError.message);
      return;
    }
    router.replace('/dashboard/overview');
    router.refresh();
  }

  return (
    <div className='relative flex min-h-screen flex-col items-center justify-center overflow-hidden md:grid lg:max-w-none lg:grid-cols-2 lg:px-0'>
      <Link href='/auth/sign-up' className='absolute top-4 right-4 z-20 text-sm underline md:top-8 md:right-8'>Create account</Link>
      <div className='relative hidden h-full flex-col p-10 lg:flex dark:border-r'>
        <div className='absolute inset-0 bg-sidebar' />
        <div className='text-sidebar-foreground relative z-20 flex items-center text-lg font-medium'>Dashboard</div>
        <InteractiveGridPattern className='mask-[radial-gradient(400px_circle_at_center,white,transparent)] inset-x-0 inset-y-[0%] h-full skew-y-12' />
        <div className='text-sidebar-foreground relative z-20 mt-auto'>
          <blockquote className='space-y-2'><p className='text-lg'>Sign in to continue to your workspace.</p></blockquote>
        </div>
      </div>
      <div className='flex min-h-screen items-center justify-center p-4 lg:min-h-0 lg:p-8'>
        <div className='w-full max-w-md space-y-6'>
          <div className='space-y-2 text-center'>
            <h1 className='text-2xl font-semibold tracking-tight'>Welcome back</h1>
            <p className='text-muted-foreground text-sm'>Enter your credentials to sign in.</p>
          </div>
          <form onSubmit={handleSubmit} className='space-y-4'>
            <div className='space-y-2'><Label htmlFor='email'>Email</Label><Input id='email' type='email' autoComplete='email' required value={email} onChange={(event) => setEmail(event.target.value)} /></div>
            <div className='space-y-2'><div className='flex items-center justify-between'><Label htmlFor='password'>Password</Label><Link href='/auth/forgot-password' className='text-muted-foreground text-xs underline underline-offset-4 hover:text-foreground'>Forgot password?</Link></div><Input id='password' type='password' autoComplete='current-password' required value={password} onChange={(event) => setPassword(event.target.value)} /></div>
            {error && <p role='alert' className='text-destructive text-sm'>{error}</p>}
            <Button type='submit' className='w-full' disabled={isSubmitting}>{isSubmitting ? 'Signing in…' : 'Sign in'}</Button>
          </form>
          <p className='text-muted-foreground text-center text-sm'>New here? <Link href='/auth/sign-up' className='text-foreground underline underline-offset-4'>Create an account</Link></p>
        </div>
      </div>
    </div>
  );
}
