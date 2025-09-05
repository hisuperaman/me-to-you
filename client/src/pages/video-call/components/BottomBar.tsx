import { faArrowDown, faInfoCircle, faMessage, faMicrophone, faMicrophoneSlash, faPhone, faUsers, faVideo, faVideoSlash } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useEffect, useRef, useState } from "react";
import { useParams } from "react-router";
import IconButton from "../../../components/IconButton";
import type { ActionButtonType, BottomBarType, DropdownMenuType, EndCallButtonType } from "../../../types";
import { motion, AnimatePresence } from "motion/react";

function TimeRoomIdLabel({

}) {
    const roomId = useParams()?.roomId
    const [now, setNow] = useState<Date>(new Date());

    useEffect(() => {
        const timer = setInterval(() => setNow(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);

    const time = now.toLocaleTimeString(undefined, {
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
    });

    return (
        <p>
            <span className="hidden sm:inline">{time} |</span> <span className="text-sm sm:text-md">{roomId}</span>
        </p>
    );
}

function ActionButton({
    disabledFaIcon,
    enabledFaIcon,
    isEnabled,
    onClick
}: ActionButtonType) {
    return (
        <button type="button" onClick={onClick} className={`${isEnabled ? 'bg-surface hover:bg-surfaceActive' : 'bg-disabledCallSurface text-disabledCallText'} flex justify-center items-center text-lg transition cursor-pointer h-16 w-14 rounded-xl`}>
            <FontAwesomeIcon icon={isEnabled ? enabledFaIcon : disabledFaIcon} />
        </button>
    )
}

export function EndCallButton({
    onClick
}: EndCallButtonType) {
    return (
        <button type="button" onClick={onClick} className={`bg-red-500 flex justify-center items-center text-lg transition cursor-pointer h-16 w-14 rounded-xl`}>
            <FontAwesomeIcon icon={faPhone} className="rotate-135" />
        </button>
    )
}


function DropdownMenu({
    activeSidebar,
    toggleSidebar
}: DropdownMenuType) {
    const eleRef = useRef<HTMLDivElement | null>(null)


    return (
        <div ref={eleRef} className="flex flex-col justify-center gap-2 p-2 rounded-2xl bg-surfaceActive">
            <IconButton isActive={activeSidebar == 'info'} faIcon={faInfoCircle} onClick={() => toggleSidebar('info')} />
            <IconButton isActive={activeSidebar == 'people'} faIcon={faUsers} onClick={() => toggleSidebar('people')} />
            <IconButton isActive={activeSidebar == 'chat'} faIcon={faMessage} onClick={() => toggleSidebar('chat')} />
        </div>
    )
}

export default function BottomBar({
    activeSidebar,
    callState,
    onToggleCallState,
    onEndCall,
    toggleSidebar
}: BottomBarType) {
    const [dropdownVisible, setDropdownVisible] = useState<boolean>(false)

    return (
        <div className="py-2 flex justify-between items-center">
            <div className="w-1/5 hidden sm:block">
                <TimeRoomIdLabel />
            </div>

            <div className="flex gap-4 flex-grow sm:flex-none justify-center">
                <div className="flex gap-2">
                    <ActionButton enabledFaIcon={faMicrophone} disabledFaIcon={faMicrophoneSlash} isEnabled={callState.audio}
                        onClick={() => {
                            onToggleCallState('audio')
                        }} />
                    <ActionButton enabledFaIcon={faVideo} disabledFaIcon={faVideoSlash} isEnabled={callState.video}
                        onClick={() => {
                            onToggleCallState('video')
                        }} />
                </div>
                <EndCallButton onClick={onEndCall} />
            </div>

            <div className="w-1/5 gap-2 justify-end hidden sm:flex">
                <IconButton isActive={activeSidebar == 'info'} faIcon={faInfoCircle} onClick={() => toggleSidebar('info')} />
                <IconButton isActive={activeSidebar == 'people'} faIcon={faUsers} onClick={() => toggleSidebar('people')} />
                <IconButton isActive={activeSidebar == 'chat'} faIcon={faMessage} onClick={() => toggleSidebar('chat')} />
            </div>

            <div className="sm:hidden relative">
                <div className="absolute right-0 -bottom-5">
                    <IconButton faIcon={faArrowDown} onClick={() => setDropdownVisible((prev) => !prev)} cls={`${dropdownVisible ? 'rotate-180' : ''}`} />
                </div>

                <div className="absolute bottom-8 right-0">
                    <AnimatePresence>
                        {dropdownVisible && (
                            <motion.div
                                initial={{ opacity: 0, y: -20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: 20 }}
                                transition={{ duration: 0.1 }}
                            >
                                <DropdownMenu activeSidebar={activeSidebar} toggleSidebar={toggleSidebar} />
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    )
}