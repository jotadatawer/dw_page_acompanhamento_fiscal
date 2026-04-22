import { CircleCheck } from "lucide-react";

export function SuccessTextIcon({message}: {message: string}) {
    return (
        <div className="flex items-center gap-2">
            <CircleCheck className="w-4 h-4 text-green-500" />
            <span className="text-green-500">{message}</span>
        </div>
    )
}