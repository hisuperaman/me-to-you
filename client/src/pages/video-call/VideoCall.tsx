import { useEffect, useRef, useState } from "react"
import { useNavigate, useParams } from "react-router"
import { useSocket } from "../../context/Socket"
import StreamingWindow from "./components/StreamingWindow"
import BottomBar, { EndCallButton } from "./components/BottomBar"
import type { CallStateType, ToggleCallStateType } from "../../types"
import Sidebar from "./components/Sidebar"
import { motion, AnimatePresence } from "motion/react"
import PageContainer from "../../components/PageContainer"
import PeopleSidebarBody from "./components/PeopleSidebarBody"
import { usePeer } from "../../context/Peer"
import { useAuth } from "../../context/Auth"
import { isLoggedIn } from "../../utils/auth"
import Loader from "../../components/Loader"
import { useRoom } from "../../context/Room"
import { toast } from "react-toastify"

export default function VideoCall({

}) {
    const room = useRoom()?.room
    const setRoom = useRoom()?.setRoom
    const { roomId } = useParams()
    const socket = useSocket()?.socket
    const user = useAuth()?.user

    const navigate = useNavigate()

    const [sidebarOpened, setSidebarOpened] = useState<boolean>(false)
    const [activeSidebar, setActiveSidebar] = useState<string | null>(null)

    const localVideoRef = useRef<HTMLVideoElement>(null);

    const [callState, setCallState] = useState<CallStateType>({
        video: true,
        audio: true
    })

    const pendingCandidates: RTCIceCandidateInit[] = [];


    useEffect(() => {
        startLocalStream(callState, roomId)

        return () => {
            localStream?.getTracks().forEach(track => track.stop());
            peer?.close();
            setRoom?.(null)
        };
    }, [])

    useEffect(() => {
        if (!room) {
            socket?.emit('join-room', { roomId }, (response: any) => {
                if (response.error) {
                    toast.error(response.message)
                    stopLocalStream()
                    return navigate('/')
                }
            })
        }
    }, [socket])

    useEffect(() => {
        if (!socket) return

        socket.on('room-update', async (data) => {
            setRoom?.(data)
        })

        socket.on('rejected', () => {
            handleEndCall()
        })

        socket.on('offer', async (data) => {
            const offer = data.offer
            const answer = await receiveOfferAndCreateAnswer(offer)
            socket.emit('answer', { answer, roomId })

            pendingCandidates.forEach(c => peer?.addIceCandidate(c));
            pendingCandidates.length = 0;
        })

        socket.on('answer', async (data) => {
            const answer = data.answer
            await receiveAnswer(answer)
            pendingCandidates.forEach(c => peer?.addIceCandidate(c));
            pendingCandidates.length = 0;
        })

        socket.on('ice-candidate', (data) => {
            const candidate = new RTCIceCandidate(data);
            if (peer?.remoteDescription) {
                peer.addIceCandidate(candidate);
            } else {
                pendingCandidates.push(candidate);
            }
        });

        return () => {
            socket.off('room-update')
            socket.off('rejected')
            socket.off('offer')
            socket.off('answer')
            socket.off('ice-candidate')
        }
    }, [socket])


    const peerContext = usePeer()

    if (!peerContext) return
    const {
        localStream,
        remoteStream,
        startLocalStream, stopLocalStream,
        toggleLocalVideo, toggleLocalAudio,
        peer,
        createOffer, receiveOfferAndCreateAnswer, receiveAnswer
    } = peerContext



    function toggleSidebar(name: string | null) {
        if (!sidebarOpened || name == activeSidebar) setSidebarOpened((prev) => !prev)

        if (sidebarOpened && name == activeSidebar) setActiveSidebar(null)

        else setActiveSidebar(name)
    }

    function closeSidebar() {
        setSidebarOpened(false)
        setActiveSidebar(null)
    }


    function handleToggleCallState(type: ToggleCallStateType) {
        if (type === 'video') {
            setCallState((prevCallState) => (
                { ...prevCallState, video: !prevCallState.video }
            ))
            toggleLocalVideo(!callState.video)
        }
        else if (type === 'audio') {
            setCallState((prevCallState) => (
                { ...prevCallState, audio: !prevCallState.audio }
            ))
            toggleLocalAudio(!callState.audio)
        }
    }

    function handleEndCall() {
        socket?.emit('end-call', { roomId }, (response: any) => {
            if (response.error) {
                toast.error(response.message)
                return
            }
            stopLocalStream()
            navigate('/')
        })
    }

    function handleApprovePending(userId: string | undefined | null) {
        socket?.emit('approve-request', { userId, roomId }, async (response: any) => {
            if (response.error) {
                toast.error(response.message)
                return
            }
            setRoom?.(response.room)


            if (response.room.participants.length > 1) {
                const offer = await createOffer()
                socket.emit('offer', { offer, roomId })
            }
        })
    }

    function handleRejectPending(userId: string | undefined | null) {
        socket?.emit('reject-request', { userId, roomId }, (response: any) => {
            if (response.error) {
                toast.error(response.message)
                return
            }
            setRoom?.(response.room)
        })
    }


    if (!isLoggedIn() || !user) return (
        <PageContainer>
            <div className="flex justify-center items-center min-h-screen">
                <Loader size="lg" />
            </div>
        </PageContainer>
    )

    if (!room) return (
        <PageContainer>
            <div className="flex justify-center items-center min-h-screen flex-col gap-4">
                <Loader size="lg" />

                <p>Waiting for host to admit</p>

                <EndCallButton onClick={handleEndCall} />

            </div>
        </PageContainer>
    )

    return (
        <PageContainer>

            <div className="flex flex-col min-h-screen overflow-x-hidden">
                <div className="flex-grow h-8 px-6 pt-4 pb-2 flex gap-4 transition">
                    <motion.div
                        animate={{ flexBasis: sidebarOpened ? '75%' : '100%' }}
                        transition={{ duration: 0.2 }}
                        className="flex-shrink-0"
                    >
                        <StreamingWindow localVideoRef={localVideoRef} localStream={localStream} remoteStream={remoteStream} callState={callState} isMuted={callState.audio == false}
                            participant={room?.participants.find(u => u._id !== user._id)}
                        />
                    </motion.div>

                    <AnimatePresence>
                        {
                            sidebarOpened && (
                                <motion.div
                                    initial={{ translateX: '100%', opacity: 0 }}
                                    animate={{ translateX: 0, opacity: 1 }}
                                    exit={{ translateX: '100%', opacity: 0 }}
                                    transition={{ duration: 0.2, ease: 'easeInOut' }}
                                    className=" absolute left-0 sm:static top-0 z-9 h-full w-full"
                                >
                                    <Sidebar title={
                                        activeSidebar == 'people' ? 'People' : (
                                            activeSidebar == 'info' ? 'Call Info' : (
                                                activeSidebar == 'chat' ? 'Chat' : ''
                                            )
                                        )
                                    } onClose={closeSidebar}>
                                        {
                                            activeSidebar == 'people' ? (
                                                <PeopleSidebarBody
                                                    participants={room?.participants}
                                                    pendingParticipants={room?.pendingParticipants}
                                                    onApprovePending={handleApprovePending}
                                                    onRejectPending={handleRejectPending}
                                                />
                                            )
                                                : ''
                                        }
                                    </Sidebar>
                                </motion.div>
                            )
                        }
                    </AnimatePresence>
                </div>

                <div className="px-6">
                    <BottomBar activeSidebar={activeSidebar} toggleSidebar={toggleSidebar} callState={callState} onToggleCallState={handleToggleCallState} onEndCall={handleEndCall} />
                </div>
            </div>

        </PageContainer>
    )
}