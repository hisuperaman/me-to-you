import { createContext, useContext, useRef, useState, type ReactNode } from "react";
import type { CallStateType } from "../types";
import { useSocket } from "./Socket";

type PeerContextType = {
    localStream: MediaStream | null
    remoteStream: MediaStream | null
    startLocalStream: (callState: CallStateType, roomId: string | undefined) => void
    toggleLocalVideo: (enabled: boolean) => void
    toggleLocalAudio: (enabled: boolean) => void
    stopLocalStream: () => void
    peer: RTCPeerConnection | null
    createOffer: () => Promise<RTCSessionDescriptionInit | undefined>
    receiveAnswer: (answer: RTCSessionDescriptionInit) => void
    receiveOfferAndCreateAnswer: (offer: RTCSessionDescriptionInit) => Promise<RTCSessionDescriptionInit | undefined>
}

const PeerContext = createContext<PeerContextType | null>(null)

export function usePeer() {
    return (
        useContext(PeerContext)
    )
}

const iceServers = [
    { urls: 'stun:stun.l.google.com:19302' },
    {
        urls: 'turn:relay1.expressturn.com:3480',
        username: '000000002072436849',
        credential: 'enPV3dfJKWb5oCMRPS7enDbCegg='
    }
]
export default function PeerProvider({
    children
}: { children: ReactNode }) {
    const peerRef = useRef<RTCPeerConnection | null>(null)

    const socket = useSocket()?.socket

    const [localStream, setLocalStream] = useState<MediaStream | null>(null)
    const [remoteStream, setRemoteStream] = useState<MediaStream | null>(null)

    async function startLocalStream(callState: CallStateType, roomId: string | undefined) {
        peerRef.current = new RTCPeerConnection({ iceServers })

        try {
            const mediaStream = await navigator.mediaDevices.getUserMedia({ video: callState.video, audio: callState.audio })
            setLocalStream(mediaStream)

            peerRef.current.ontrack = event => {
                setRemoteStream(event.streams[0])
            };
            mediaStream.getTracks().forEach(track => peerRef.current?.addTrack(track, mediaStream));


            peerRef.current.onicecandidate = event => {
                if (event.candidate) {
                    socket?.emit('ice-candidate', { candidates: event.candidate, roomId });
                }
            };
        }
        catch (e) {
            console.log("Error accessing camera:", e)
        }


    }

    function stopLocalStream() {
        if (localStream) {
            // Remove and stop all tracks
            localStream.getTracks().forEach(track => {
                localStream.removeTrack(track);
                track.stop();
            });
            setLocalStream(null);
        }

        if (peerRef.current) {
            peerRef.current.close();
            peerRef.current = null;
        }
    }


    const toggleLocalVideo = async (enabled: boolean) => {
        const videoTrack = localStream?.getVideoTracks()[0];
        if (!videoTrack && enabled) {
            // If enabling and no track exists, get a new track
            const newStream = await navigator.mediaDevices.getUserMedia({ video: true });
            localStream?.addTrack(newStream.getVideoTracks()[0]);
        }
        if (videoTrack) {
            if (enabled) {
                // Re-enable the track if it was stopped
                videoTrack.enabled = true;
            } else {
                // Stop the track to turn off the camera
                videoTrack.stop();
                localStream?.removeTrack(videoTrack);
            }
        }
    };


    const toggleLocalAudio = async (enabled: boolean) => {
        const audioTrack = localStream?.getAudioTracks()[0];

        if (!audioTrack && enabled) {
            // If enabling and no track exists, get a new audio track
            const newStream = await navigator.mediaDevices.getUserMedia({ audio: true });
            localStream?.addTrack(newStream.getAudioTracks()[0]);
        } else if (audioTrack) {
            if (enabled) {
                // Re-enable the track if it was stopped
                audioTrack.enabled = true;
            } else {
                // Stop the track to turn off the mic
                audioTrack.stop();
                localStream?.removeTrack(audioTrack);
            }
        }
    };


    // webrtc functions
    async function createOffer() {
        const offer = await peerRef.current?.createOffer()
        await peerRef.current?.setLocalDescription(offer)
        return offer
    }
    async function receiveOfferAndCreateAnswer(offer: RTCSessionDescriptionInit) {
        await peerRef.current?.setRemoteDescription(new RTCSessionDescription(offer))
        const answer = await peerRef.current?.createAnswer()
        await peerRef.current?.setLocalDescription(answer)
        return answer
    }
    async function receiveAnswer(answer: RTCSessionDescriptionInit) {
        await peerRef.current?.setRemoteDescription(new RTCSessionDescription(answer))
    }





    return (
        <PeerContext.Provider
            value={{
                localStream,
                remoteStream,
                startLocalStream,
                toggleLocalVideo,
                toggleLocalAudio,
                stopLocalStream,
                peer: peerRef.current,
                createOffer,
                receiveAnswer,
                receiveOfferAndCreateAnswer
            }}
        >
            {children}
        </PeerContext.Provider>
    )
}