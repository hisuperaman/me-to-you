import { faCancel, faCheck } from "@fortawesome/free-solid-svg-icons"
import type { PendingPersonCard, PeopleSidebarBodyType, PeopleSidebarSectionProps, PersonCardType } from "../../../types"
import AvatarImage from "../../../components/AvatarImage"
import IconButton from "../../../components/IconButton"

function PersonCard({
    user
}: PersonCardType) {
    return (
        <div className="p-4 flex justify-between items-center border-b border-border last:border-none">
            <div className="flex gap-4 items-center">
                <div className="w-12 h-12 overflow-hidden rounded-full">
                    <AvatarImage avatar={user.avatar} />
                </div>

                <div className="">
                    <p>{user.fullname} (You)</p>
                    <p className="text-secondaryText text-sm">
                        {user.isOwner ? 'Host' : 'Participant'}
                    </p>
                </div>
                {/* <div className="w-[40%]">
                <OutlineIconButton faIcon={faMicrophoneSlash} onClick={() => ''} />
                <OutlineIconButton faIcon={faEllipsisV} onClick={() => ''} />
            </div> */}
            </div>

        </div>
    )
}

function PendingPersonCard({
    user,
    onConfirm,
    onCancel
}: PendingPersonCard) {
    return (
        <div className="p-4 flex flex-col justify-center items-between border-b border-border last:border-none">
            <div className="flex gap-4 items-center">
                <div className="w-12 h-12 overflow-hidden rounded-full">
                    <AvatarImage avatar={user.avatar} />
                </div>

                <div className="">
                    <p>{user.fullname} (You)</p>
                    <p className="text-secondaryText text-sm">
                        Request
                    </p>
                </div>
            </div>

            <div className="flex justify-end gap-2">
                <IconButton faIcon={faCancel} onClick={onCancel} />
                <IconButton faIcon={faCheck} onClick={onConfirm} />
            </div>
        </div>
    )
}

function PeopleSidebarSection({
    title,
    children
}: PeopleSidebarSectionProps) {
    return (
        <div>
            <p className="text-secondaryText text-sm">{title}</p>

            <div className="flex flex-col gap-2 border border-border rounded-xl">

                {children}

            </div>
        </div>
    )
}

export default function PeopleSidebarBody({
    participants,
    pendingParticipants,
    onApprovePending,
    onRejectPending
}: PeopleSidebarBodyType) {

    return (
        <div className="pt-8 flex flex-col gap-2">
            {
                pendingParticipants && pendingParticipants.length > 0 && (
                    <PeopleSidebarSection title={'REQUESTS'}>
                        {
                            pendingParticipants?.map((user, index) => {
                                return (
                                    <PendingPersonCard key={index} user={user} onCancel={() => onRejectPending(user._id)} onConfirm={() => onApprovePending(user._id)} />
                                )

                            })
                        }
                    </PeopleSidebarSection>
                )
            }
            <PeopleSidebarSection title={'ON CALL'}>
                {
                    participants?.map((user, index) => {
                        return (
                            <PersonCard key={index} user={user} />
                        )

                    })
                }
            </PeopleSidebarSection>
        </div>
    )
}