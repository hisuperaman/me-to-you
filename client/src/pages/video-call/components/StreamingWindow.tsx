import { faMicrophoneSlash } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import type { StreamingWindowType } from "../../../types";
import { useAuth } from "../../../context/Auth";
import AvatarImage from "../../../components/AvatarImage";
import { useEffect, useRef } from "react";

export default function StreamingWindow({
    localStream,
    remoteStream,
    callState,
    isMuted,
    participant,
    localVideoRef
}: StreamingWindowType) {
    const user = useAuth()?.user

    const remoteVideoRef = useRef<HTMLVideoElement>(null);
    const remoteAudioRef = useRef<HTMLVideoElement>(null);

    useEffect(() => {
        if (remoteVideoRef.current) remoteVideoRef.current.srcObject = remoteStream || null;
        if (remoteAudioRef.current) remoteAudioRef.current.srcObject = remoteStream || null;
    }, [remoteStream]);

    useEffect(() => {
        if (localVideoRef.current) {
            localVideoRef.current.srcObject = localStream || null
        };
    }, [localStream, callState.video]);

    return (
        <div className="relative h-full bg-surface rounded-xl overflow-hidden">
            {remoteStream && (
                <>
                    {(remoteStream.getVideoTracks().length > 0) && (
                        <video
                            ref={remoteVideoRef}
                            className="-scale-x-100 w-full h-full object-fit"
                            autoPlay
                            playsInline
                            muted
                        />
                    )}
                    {(remoteStream.getAudioTracks().length > 0) && (
                        <audio
                            ref={remoteAudioRef}
                            autoPlay
                            hidden
                        />
                    )}
                </>
            )}

            {
                (remoteStream && remoteStream.getVideoTracks().length == 0) && (
                    <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2  rounded-full w-24 h-24 overflow-hidden">
                        <AvatarImage avatar={participant?.avatar} />
                    </div>
                )
            }

            {
                isMuted && (
                    <FontAwesomeIcon icon={faMicrophoneSlash} className="absolute right-4 top-4" />
                )
            }


            <div className="w-[25%] h-56 absolute bottom-2 right-4 border border-border rounded-xl bg-surface overflow-hidden">
                {localStream && (
                    <>
                    {!callState?.video ? (
                        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2  rounded-full w-24 h-24 overflow-hidden">
                            <AvatarImage avatar={user?.avatar} />
                        </div>
                    ) :
                            <video
                                ref={localVideoRef}
                                className="-scale-x-100 w-full h-full object-fit bg-transparent"
                                autoPlay
                                playsInline
                                muted
                            />
                }
                    </>
                )}


                {
                    isMuted && (
                        <FontAwesomeIcon icon={faMicrophoneSlash} className="absolute right-4 top-4" />
                    )
                }
            </div>
        </div>
    )
}