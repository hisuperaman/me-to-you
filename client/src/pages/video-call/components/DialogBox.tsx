import { faCancel, faCheck } from "@fortawesome/free-solid-svg-icons";
import IconButton from "../../../components/IconButton";
import type { DialogBoxType } from "../../../types";

export default function DialogBox({
    text,
    onConfirm,
    onCancel,
}: DialogBoxType) {
    return (
        <div className="absolute left-0 top-0 z-9 h-screen w-screen bg-dialog-box-wrapper">

            <div className="absolute left-[50%] top-[50%] -translate-x-[50%] -translate-y-[50%] bg-background p-4 flex flex-col gap-4 rounded-xl w-96">
                <p>{text}</p>

                <div className="flex justify-between">
                    <IconButton faIcon={faCancel} onClick={onCancel} />
                    <IconButton faIcon={faCheck} onClick={onConfirm} />
                </div>
            </div>
        </div>

    )
}