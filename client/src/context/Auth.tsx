import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { AuthContextType, UserType } from "../types";
import { getAuthToken, isLoggedIn } from "../utils/auth";
import config from "../config";
import { useLocation, useNavigate } from "react-router";

const AuthContext = createContext<AuthContextType | null>(null)

export function useAuth() {
    return useContext(AuthContext)
}

const allowedPaths = ['/login', '/signup']
export default function AuthProvider({
    children
}: { children: ReactNode }) {
    const [user, setUser] = useState<UserType | null>(null)
    const navigate = useNavigate()
    const location = useLocation()

    async function fetchUser() {
        if(isLoggedIn()) {
            const response = await fetch(`${config.SERVER_URL}/auth/getUser`, {
                headers: {
                    Authorization: `Bearer ${getAuthToken()}`
                }
            })
            if(!response.ok) return

            const data = await response.json()
            setUser(data.user)
        }
        else {
            if(!allowedPaths.includes(location.pathname)) navigate('/login')
        }
    }

    useEffect(() => {
        fetchUser()
    }, [])

    return (
        <AuthContext.Provider value={{ user, setUser }}>
            {children}
        </AuthContext.Provider>
    )
}