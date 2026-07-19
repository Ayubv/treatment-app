import { usePage } from "@inertiajs/react";

export function usePermission() {
    const { auth } = usePage().props as any;

    console.log(auth);

    const can = (permission: string) => {
        return auth.permissions.includes(permission);
    };

    return { can };
}