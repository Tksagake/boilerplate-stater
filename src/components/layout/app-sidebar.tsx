'use client';

import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupLabel, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarMenuSub, SidebarMenuSubButton, SidebarMenuSubItem, SidebarRail } from '@/components/ui/sidebar';
import { UserAvatarProfile } from '@/components/user-avatar-profile';
import { navGroups } from '@/config/nav-config';
import { useFilteredNavGroups } from '@/hooks/use-nav';
import { useCurrentUser } from '@/features/auth/hooks/use-current-user';
import { createClient } from '@/lib/supabase/client';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Icons } from '../icons';
import { OrgSwitcher } from '../org-switcher';

export default function AppSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { user } = useCurrentUser();
  const filteredGroups = useFilteredNavGroups(navGroups);

  async function signOut() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.replace('/auth/sign-in');
    router.refresh();
  }

  return (
    <Sidebar collapsible='icon' variant='floating' glass>
      <SidebarHeader className='group-data-[collapsible=icon]:pt-4'><OrgSwitcher /></SidebarHeader>
      <SidebarContent className='overflow-x-hidden'>
        {filteredGroups.map((group) => (
          <SidebarGroup key={group.label || 'ungrouped'} className='py-1'>
            {group.label && <SidebarGroupLabel className='px-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground/75'>{group.label}</SidebarGroupLabel>}
            <SidebarMenu>
              {group.items.map((item) => {
                const Icon = item.icon ? Icons[item.icon] : Icons.logo;
                return item.items && item.items.length > 0 ? (
                  <Collapsible key={item.title} defaultOpen={item.isActive} render={<SidebarMenuItem />}>
                    <CollapsibleTrigger render={<SidebarMenuButton tooltip={item.title} isActive={pathname === item.url} className='group/collapsible h-10 rounded-xl px-3 transition-all duration-200 ease-out hover:bg-foreground/[0.06] active:scale-[0.98] active:bg-foreground/10 data-[active]:bg-primary/10 data-[active]:text-primary' />}>
                      {item.icon && <Icon />}
                      <span>{item.title}</span>
                      <Icons.chevronRight className='ml-auto transition-transform duration-300 group-data-panel-open/collapsible:rotate-90' />
                    </CollapsibleTrigger>
                    <CollapsibleContent><SidebarMenuSub>{item.items.map((subItem) => (
                      <SidebarMenuSubItem key={subItem.title}>
                        <SidebarMenuSubButton render={<Link href={subItem.url} aria-label={subItem.title} />} isActive={pathname === subItem.url}><span>{subItem.title}</span></SidebarMenuSubButton>
                      </SidebarMenuSubItem>
                    ))}</SidebarMenuSub></CollapsibleContent>
                  </Collapsible>
                ) : (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton render={<Link href={item.url} aria-label={item.title} />} tooltip={item.title} isActive={pathname === item.url} className='h-10 rounded-xl px-3 transition-all duration-200 ease-out hover:bg-foreground/[0.06] active:scale-[0.98] active:bg-foreground/10 data-[active]:bg-primary/10 data-[active]:text-primary'><Icon /><span>{item.title}</span></SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroup>
        ))}
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu><SidebarMenuItem>
          <DropdownMenu>
            <DropdownMenuTrigger render={<SidebarMenuButton size='lg' className='h-12 rounded-xl transition-all duration-200 hover:bg-foreground/[0.06] active:scale-[0.98] data-popup-open:bg-foreground/[0.08] data-popup-open:text-foreground' />}>
              <UserAvatarProfile className='h-8 w-8 rounded-lg' showInfo user={user} /><Icons.chevronsDown className='ml-auto size-4' />
            </DropdownMenuTrigger>
            <DropdownMenuContent className='w-(--anchor-width) min-w-56 rounded-lg' side='bottom' align='end' sideOffset={4}>
              <DropdownMenuGroup><DropdownMenuLabel className='p-0 font-normal'><div className='px-1 py-1.5'><UserAvatarProfile className='h-8 w-8 rounded-lg' showInfo user={user} /></div></DropdownMenuLabel></DropdownMenuGroup>
              <DropdownMenuSeparator />
              <DropdownMenuGroup>
                <DropdownMenuItem onClick={() => router.push('/dashboard/profile')}><Icons.account className='mr-2 h-4 w-4' />Profile</DropdownMenuItem>
                <DropdownMenuItem onClick={() => router.push('/dashboard/billing')}><Icons.creditCard className='mr-2 h-4 w-4' />Billing</DropdownMenuItem>
                <DropdownMenuItem onClick={() => router.push('/dashboard/notifications')}><Icons.notification className='mr-2 h-4 w-4' />Notifications</DropdownMenuItem>
              </DropdownMenuGroup>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={signOut}><Icons.logout aria-hidden className='mr-2 h-4 w-4' />Sign out</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </SidebarMenuItem></SidebarMenu>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
