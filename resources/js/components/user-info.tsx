import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useInitials } from '@/hooks/use-initials';
import type { User } from '@/types';

export function UserInfo({
    user,
    showEmail = false,
}: {
    user: User;
    showEmail?: boolean;
}) {
    const getInitials = useInitials();

    return (
        <>
            <Avatar className="h-9 w-9 overflow-hidden rounded-full ring-2 ring-slate-600">
                <AvatarImage src={user.avatar} alt={user.name} />

                <AvatarFallback className="rounded-full bg-emerald-600 font-semibold text-white">
                    {getInitials(user.name)}
                </AvatarFallback>
            </Avatar>

            <div className="grid flex-1 text-left leading-tight">
                <span className="truncate text-sm font-semibold text-white">
                    {user.name}
                </span>

                {showEmail && (
                    <span className="truncate text-xs text-slate-300">
                        {user.email}
                    </span>
                )}
            </div>
        </>
    );
}