
import { usePage } from "@inertiajs/react";
import { useEffect } from "react";

import { toast } from "sonner";

import type { PageProps } from "@/types";

export default function FlashMessage() {
    const { flash } = usePage<PageProps>().props;

    useEffect(() => {
        if (flash.success) {
            toast.success(flash.success);
        }

        if (flash.error) {
            toast.error(flash.error);
        }

        if (flash.warning) {
            toast.warning(flash.warning);
        }
    }, [flash]);

    return null;
}