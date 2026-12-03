'use client';

import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { UserAvatarProfile } from '@/components/user-avatar-profile';
import { useCurrentUser } from '@/features/auth/hooks/use-current-user';
import { createClient } from '@/lib/supabase/client';
import { useRouter } from 'next/navigation';

export function UserNav() {
  const { user } = useCurrentUser();
  const router = useRouter();

  async function signOut() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.replace('/auth/sign-in');
    router.refresh();
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant='ghost' className='relative h-8 w-8 rounded-full' />}><UserAvatarProfile user={user} /></DropdownMenuTrigger>
      <DropdownMenuContent className='w-56' align='end' sideOffset={10}>
        <DropdownMenuGroup><DropdownMenuLabel className='font-normal'><div className='flex flex-col space-y-1'><p className='text-sm leading-none font-medium'>{user?.user_metadata?.full_name || 'Account'}</p><p className='text-muted-foreground text-xs leading-none'>{user?.email}</p></div></DropdownMenuLabel></DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuItem onClick={() => router.push('/dashboard/profile')}>Profile</DropdownMenuItem>
          <DropdownMenuItem onClick={() => router.push('/dashboard/billing')}>Billing</DropdownMenuItem>
          <DropdownMenuItem onClick={() => router.push('/dashboard/notifications')}>Notifications</DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={signOut}>Sign out</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
