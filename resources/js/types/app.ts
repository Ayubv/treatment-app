
import type { PageProps as InertiaPageProps } from "@inertiajs/core";
import type { Auth } from "./auth";


export interface Flash {
    success?: string;
    error?: string;
    warning?: string;
}

export interface PageProps extends InertiaPageProps {
    auth: Auth;
    name: string;
    sidebarOpen: boolean;
    flash: Flash;

    [key: string]: unknown;
}