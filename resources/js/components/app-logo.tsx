import AppLogoIcon from "@/components/app-logo-icon";

export default function AppLogo() {
    return (
        <>
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-600 to-green-500 shadow-lg shadow-emerald-500/30">
                <AppLogoIcon className="h-7 w-7 text-white" />
            </div>

            <div className="ml-3 flex flex-col">
                <span className="text-lg font-bold tracking-tight text-slate-800 dark:text-white">
                    Livestock Manager
                </span>

                <span className="text-xs text-slate-500 dark:text-slate-400">
                    Smart Animal Health System
                </span>
            </div>
        </>
    );
}