import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import type { OutlineIconButtonType } from "../types";

export default function OutlineIconButton({
    faIcon,
    onClick
}: OutlineIconButtonType) {
    return (
        <button type="button" onClick={onClick} className="text-lg hover:bg-surfaceActive px-4 py-2 rounded-full cursor-pointer transition active:scale-105">
            <FontAwesomeIcon icon={faIcon} />
        </button>
    )
}