import { faDoorOpen, faGear, faQuestionCircle, faVideoCamera } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useEffect, useState } from "react";
import IconButton from "../../../components/IconButton";
import { useNavigate } from "react-router";
import AvatarImage from "../../../components/AvatarImage";
import { useAuth } from "../../../context/Auth";
import { onLogout } from "../../../utils/auth";


function DateTimeLabel() {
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

    const date = now.toLocaleDateString(undefined, {
        weekday: "short",
        month: "short",
        day: "numeric",
    });

    return (
        <p>{time} | {date}</p>
    );
}

export default function NavBar({

}) {
    const user = useAuth()?.user

    const navigate = useNavigate()

    async function handleLogout() {
        onLogout()
        navigate('/login')
    }

    return (
        <nav className="flex justify-between border-b border-border p-6 items-center text-secondaryText">
            <div className="flex items-center gap-2 text-2xl">
                <FontAwesomeIcon icon={faVideoCamera} />
                <p className="font-semibold">Me 2 You</p>
            </div>

            <div className="flex gap-8 text-secondaryText items-center">
                <div className="items-center gap-4 hidden sm:flex">
                    <DateTimeLabel />

                    <IconButton faIcon={faQuestionCircle} onClick={() => ''} />
                    <IconButton faIcon={faGear} onClick={() => ''} />
                    <IconButton faIcon={faDoorOpen} onClick={handleLogout} />
                </div>

                <div className="sm:hidden">
                    <IconButton faIcon={faDoorOpen} onClick={handleLogout} />
                </div>

                <div>
                    <div className="rounded-full w-16 h-16 overflow-hidden cursor-pointer hover:border-surfaceActive border-2 border border-surface transition">
                        <AvatarImage avatar={user?.avatar} />
                    </div>
                </div>
            </div>
        </nav>
    )
}