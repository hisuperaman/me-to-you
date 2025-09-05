import type { IconProp } from "@fortawesome/fontawesome-svg-core";
import NavBar from "./components/NavBar";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAdd, faKeyboard, faVideoCamera } from "@fortawesome/free-solid-svg-icons";
import { Link, useNavigate } from "react-router";
import { useSocket } from "../../context/Socket";
import { useEffect, useRef, type RefObject } from "react";
import PageContainer from "../../components/PageContainer";
import { isLoggedIn } from "../../utils/auth";
import Loader from "../../components/Loader";
import { toast } from "react-toastify";
import { useRoom } from "../../context/Room";

type ActionButtonType = {
    faIcon: IconProp,
    label: string,
    onClick: () => void
}

type InputFieldType = {
    ref: RefObject<HTMLInputElement | null>,
    faIcon: IconProp,
    placeholder: string,
}

function ActionButton({
    faIcon, label, onClick
}: ActionButtonType) {
    return (
        <button type="button" onClick={onClick} className="active:scale-95 flex items-center gap-4 text-lg hover:bg-surfaceActive px-6 py-4 rounded-full bg-surface cursor-pointer transition">
            <FontAwesomeIcon icon={faIcon} />
            <p>{label}</p>
        </button>
    )
}

function InputField({
    ref,
    faIcon,
    placeholder
}: InputFieldType) {
    return (
        <div className="relative group">
            <input
                ref={ref}
                type="text"
                placeholder={placeholder}
                className="w-full border-surface focus:border-surfaceActive transition border rounded-full pr-4 pl-12 py-4 outline-none"
            />

            <FontAwesomeIcon icon={faIcon} className="absolute group-focus-within:text-primaryText transition left-4 top-5 text-secondaryText" />
        </div>
    )
}

export default function Home({

}) {
    const socket = useSocket()?.socket

    const roomIdInputRef = useRef<HTMLInputElement | null>(null)

    const navigate = useNavigate()

    const setRoom = useRoom()?.setRoom

    useEffect(() => {
        if (!socket) return


    }, [socket])

    function handleNewCall() {
        socket?.emit('new-call', {}, (response: any) => {
            if (response.error) {
                toast.error(response.message)
            }
            const r = response.room
            setRoom?.(r)
            navigate(`/${r.id}`)
        })
    }

    function handleJoinCall() {
        if (roomIdInputRef.current) navigate(`/${roomIdInputRef.current.value}`)
    }

    if (!isLoggedIn()) return (
        <PageContainer>
            <div className="flex justify-center items-center min-h-screen">
                <Loader size="lg" />
            </div>
        </PageContainer>
    )

    return (
        <PageContainer>

            <NavBar />

            <div className="flex justify-between gap-16 lg:gap-8 px-[10%] pt-[6%] py-8 lg:flex-row flex-col">
                <div className="lg:w-3/5 mx-auto flex flex-col gap-8">
                    <div className="flex flex-col gap-8 pb-12 border-b border-border">
                        <div className="flex flex-col gap-2">
                            <p className="text-5xl">Video calls for everyone</p>
                            <p className="text-secondaryText">
                                Connect, collaborate, and celebrate from anywhere with Me 2 You
                            </p>
                        </div>

                        <div className="2xl:flex justify-between">
                            <ActionButton faIcon={faVideoCamera} label={'New Call'} onClick={() => handleNewCall()} />

                            <div className="flex gap-2 mt-4 2xl:mt-0">
                                <InputField ref={roomIdInputRef} faIcon={faKeyboard} placeholder={'Enter a code'} />
                                <div className="">
                                    <ActionButton faIcon={faAdd} label={'Join'} onClick={() => handleJoinCall()} />
                                </div>
                            </div>
                        </div>
                    </div>

                    <div>
                        <p className="text-secondaryText">
                            <Link to={'/'} className="underline underline-offset-4 text-primaryText">Learn more</Link> about <span className="font-semibold">Me 2 You</span>.
                        </p>
                    </div>
                </div>

                <div className="flex flex-col items-center gap-4 lg:w-2/5 mx-auto">
                    <div className="rounded-full overflow-hidden lg:w-78 w- md:w-64 sm:w-58 w-48">
                        <img src="/hero.jpg" alt="hero-image" />
                    </div>

                    <div className="flex flex-col gap-1 items-center">
                        <p className="text-xl">
                            Get a link you can share
                        </p>
                        <p className="text-secondaryText text-sm text-center">
                            Click <span className="font-semibold">New Call</span> to get a link you can send to person you want to interact with.
                        </p>
                    </div>
                </div>
            </div>

        </PageContainer>
    )
}