

import { useEffect, useState } from "react";
import { timeAgo } from "@/lib/utils/timeAgo";

interface Props {
    date: string;
}

export default function TimeAgo({ date }: Props) {
    const [text, setText] = useState("");

    useEffect(() => {
        setText(timeAgo(date));
    }, [date]);

    return <>{text}</>;
}