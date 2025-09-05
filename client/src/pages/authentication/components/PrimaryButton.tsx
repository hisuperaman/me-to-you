import Loader from "../../../components/Loader";
import type { PrimaryButtonType } from "../../../types";

export default function PrimaryButton({
    label,
    onClick,
    isLoading=false
}: PrimaryButtonType) {
    return (
        <button type="button" onClick={onClick} disabled={isLoading} className="bg-onSurface py-4 h-16 text-lg hover:bg-surfaceActive active:bg-border transition cursor-pointer">
            {
                isLoading ? <Loader /> : label
            }
        </button>
    )
}