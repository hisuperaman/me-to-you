import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import type { IconButtonType } from "../types"


export default function IconButton({
    isActive=false,
    faIcon,
    onClick,
    cls = ''
}: IconButtonType) {
    return (
        <button type="button" onClick={onClick} className={`active:scale-95 text-xl hover:bg-surfaceActive px-4 py-2 rounded-full cursor-pointer transition ${isActive ? 'bg-surfaceActive' : 'bg-surface'} ${cls}`}>
            <FontAwesomeIcon icon={faIcon} />
        </button>
    )
}
