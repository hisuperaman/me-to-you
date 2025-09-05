import { createContext, useContext, useState, type ReactNode } from "react";
import type { RoomContextType, RoomType } from "../types";

const RoomContext = createContext<RoomContextType | null>(null)

export function useRoom() {
    return useContext(RoomContext)
}

export default function RoomProvider({
    children
}: { children: ReactNode }) {
    const [room, setRoom] = useState<RoomType | null>(null)

    return (
        <RoomContext.Provider value={{ room, setRoom }}>
            {children}
        </RoomContext.Provider>
    )
}