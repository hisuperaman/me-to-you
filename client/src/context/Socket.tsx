import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import io from "socket.io-client"
import config from "../config";
import type { SocketContextType } from "../types";



const SocketContext = createContext<SocketContextType>(null);

export function useSocket() {
    return useContext(SocketContext)
}

export default function SocketProvider({
    children
}: { children: ReactNode }) {
    const [socket, setSocket] = useState<any>(null)

    useEffect(() => {
        const s = io(config.SERVER_URL, {
            auth: { token: localStorage.getItem("token") },
        });

        setSocket(s)

        return () => {
            socket.disconnect();
        };
    }, []);

    return (
        <SocketContext.Provider value={{ socket }}>
            {children}
        </SocketContext.Provider>
    )
}