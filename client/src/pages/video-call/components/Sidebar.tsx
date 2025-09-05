import { faClose } from "@fortawesome/free-solid-svg-icons";
import type { SidebarType } from "../../../types";
import OutlineIconButton from "../../../components/OutlineIconButton";






export default function Sidebar({
    title,
    onClose,
    children
}: SidebarType) {
    return (
        <div className="w-full bg-surface rounded-xl h-full p-4">
            <div className="flex justify-between text-xl items-center">
                <p>{title}</p>

                <OutlineIconButton faIcon={faClose} onClick={() => onClose()} />
            </div>

            {children}

        </div>
    )
}