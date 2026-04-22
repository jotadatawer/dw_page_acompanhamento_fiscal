import { CircleAlert } from "lucide-react";

export function ErrorTextIcon({message}: {message: string}) {
    return (
        <div className="flex items-center gap-2">
            <CircleAlert className="w-4 h-4 text-red-500" />
            <span className="text-red-500">{message}</span>
        </div>
    )
}