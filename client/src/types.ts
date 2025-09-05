import type { IconProp } from "@fortawesome/fontawesome-svg-core"
import type { ChangeEventHandler, ReactNode, RefObject } from "react"
import type { Socket } from "socket.io-client"

export type IconButtonType = {
    isActive?: boolean,
    faIcon: IconProp,
    onClick: () => void,
    cls?: string
}

export type SocketContextType = {
    socket: Socket
} | null

export type ActionButtonType = {
    disabledFaIcon: IconProp,
    enabledFaIcon: IconProp,
    isEnabled: boolean,
    onClick: () => void
}

export type EndCallButtonType = {
    onClick: () => void
}

export type StreamingWindowType = {
    localStream: MediaStream | null
    remoteStream: MediaStream | null
    callState: CallStateType
    participant: UserType | null | undefined
    isMuted: boolean
    localVideoRef: RefObject<HTMLVideoElement | null>
}

export type CallStateType = {
    video: boolean,
    audio: boolean
}

export type ToggleCallStateType = 'video' | 'audio'

export type BottomBarType = {
    activeSidebar: string | null
    callState: CallStateType,
    onToggleCallState: (type: ToggleCallStateType) => void
    onEndCall: () => void
    toggleSidebar: (name: string) => void
}

export type OutlineIconButtonType = {
    faIcon: IconProp,
    onClick: () => void
}

export type SidebarType = {
    title: string
    onClose: () => void,
    children: ReactNode
}

export type WelcomePaneType = {
    text: string
}

export type FormPaneContainerType = {
    title: string,
    children: ReactNode
}

export type AuthContainerType = {
    welcomePane: ReactNode,
    formPane: ReactNode,
}

export type PageContainerType = {
    children: ReactNode
}

export type InputFieldType = {
    label: string,
    value: string,
    onChange: ChangeEventHandler<HTMLInputElement>,
    onEnter?: () => void;
    type?: string,
    placeholder?: string
}

export type PrimaryButtonType = {
    label: string,
    onClick?: () => void,
    isLoading?: boolean
}

export type AlertType = {
    text: string
    alertType?: string
    duration?: number
}

export type AvatarType = {
    srcObject: string
    alt: string
    isActive?: boolean,
    onClick: () => void
}

export type AvatarImageType = {
    avatar: string | null | undefined
}

export type AuthContextType = {
    user: UserType | null
    setUser: React.Dispatch<React.SetStateAction<UserType | null>>
}

export type UserType = {
    "_id"?: string | null,
    "createdAt"?: string | null,
    "fullname"?: string | null,
    "email"?: string | null,
    "avatar"?: string | null,
    "isOwner"?: boolean | null
}

export type InCallUserType = UserType & {
    role: string | null
}

export type PeopleSidebarBodyType = {
    participants: UserType[] | undefined
    pendingParticipants: UserType[] | undefined
    onApprovePending: (userId: string | null | undefined) => void
    onRejectPending: (userId: string | null | undefined) => void
}

export type PersonCardType = {
    user: UserType
}

export type DialogBoxType = {
    text: string,
    onConfirm: () => void
    onCancel: () => void
}

export type RoomType = {
    id: string
    ownerId: string
    participants: UserType[]
    pendingParticipants: UserType[]
    createdAt: Date
}

export type RoomContextType = {
    room: RoomType | null
    setRoom: React.Dispatch<React.SetStateAction<RoomType | null>>
}

export type DropdownMenuType = {
    activeSidebar: string | null
    toggleSidebar: (sidebar: string) => void
}

export type PeopleSidebarSectionProps = {
    title: string
    children: ReactNode
}

export type PendingPersonCard = {
    user: UserType
    onConfirm: () => void
    onCancel: () => void
}