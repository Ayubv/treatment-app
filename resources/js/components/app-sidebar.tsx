import { Link } from '@inertiajs/react';
import {
    LayoutGrid,
    FolderTree,
    Users,
    Shield,
    KeyRound,
    FileText,
    Package,
    Newspaper,
    ListTree,
    Stethoscope,
    HeartPulse,
    BookOpenText,
    ClipboardList,
} from 'lucide-react';

import AppLogo from '@/components/app-logo';
//import { NavFooter } from '@/components/nav-footer';
import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar';
import { dashboard } from '@/routes';
//import type { NavItem } from '@/types';
import { usePermission } from '../hooks/use-permission';

const mainNavItems = [
    {
        title: 'ড্যাশবোর্ড',
        href: dashboard(),
        icon: LayoutGrid,
    },
    {
        title: 'ক্যাটাগরিসমূহ',
        href: '/categories',
        icon: FolderTree,
        permission: 'categories.view',
    },
    {
        title: 'ব্যবহারকারী',
        href: '/users',
        icon: Users,
        permission: 'users.view',
    },
    {
        title: 'ভূমিকা',
        href: '/roles',
        icon: Shield,
        permission: 'roles.view',
    },
    {
        title: 'অনুমতিসমূহ',
        href: '/permissions',
        icon: KeyRound,
        permission: 'permissions.view',
    },

    {
        title: 'কনট্যাক্টস',
        href: '/contacts',
        icon: KeyRound,
        permission: 'contacts.view',
    },

    {
        title: 'পোস্টসমূহ',
        href: '/posts',
        icon: FileText,
        permission: 'posts.view',
    },
    {
        title: 'পণ্যসমূহ',
        href: '/products',
        icon: Package,
        permission: 'products.view',
    },
    {
        title: 'সংবাদ',
        href: '/news',
        icon: Newspaper,
        permission: 'news.view',
    },
    {
        title: 'সংবাদের তালিকা',
        href: '/news/newslist',
        icon: ListTree,
        permission: 'news.view',
    },

    // Livestock Management
    {
        title: 'রোগসমূহ',
        href: '/diseases',
        icon: Stethoscope,
        permission: 'diseases.view',
    },
    {
        title: 'লক্ষণসমূহ',
        href: '/symptoms',
        icon: HeartPulse,
        permission: 'symptoms.view',
    },
    {
        title: 'চিকিৎসা নির্দেশিকা',
        href: '/treatment-books',
        icon: BookOpenText,
        permission: 'treatment-books.view',
    },
    {
        title: 'প্রেসক্রিপশন',
        href: '/treatments',
        icon: ClipboardList,
        permission: 'treatments.view',
    },

     {
        title: 'Post',
        href: '/posts',
        icon: ClipboardList,
        permission: 'posts.view',
    },
];

// const footerNavItems: NavItem[] = [
//     {
//         title: 'Repository',
//         href: 'https://github.com/laravel/react-starter-kit',
//         icon: FolderGit2,
//     },
//     {
//         title: 'Documentation',
//         href: 'https://laravel.com/docs/starter-kits#react',
//         icon: BookOpen,
//     },
// ];

export function AppSidebar() {
    const { can } = usePermission();

    console.log('Main Items:', mainNavItems);

    const filteredItems = mainNavItems.filter(
        (item) => !item.permission || can(item.permission),
    );

    console.log('Filtered Items:', filteredItems);

    return (
        <Sidebar collapsible="icon" variant="inset">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href={dashboard()} prefetch>
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                <NavMain items={filteredItems} />
            </SidebarContent>

            <SidebarFooter>
                {/* <NavFooter items={footerNavItems} className="mt-auto" /> */}
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
