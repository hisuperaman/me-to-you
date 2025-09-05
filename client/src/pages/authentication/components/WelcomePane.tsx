import { faVideoCamera } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import type { WelcomePaneType } from "../../../types";

export default function WelcomePane({
    text
}: WelcomePaneType) {
    return (
        <div className="p-4 flex flex-col justify-between flex-grow">
            <div>
                Me 2 You
            </div>

            <div className="flex flex-col gap-2 text-4xl items-center">
                <FontAwesomeIcon icon={faVideoCamera} className="text-6xl" />
                <p className="font-semibold">Welcome</p>
                <p className="text-secondaryText text-lg">{text}</p>
            </div>

            <div>
                me2you.com
            </div>
        </div>
    )
}