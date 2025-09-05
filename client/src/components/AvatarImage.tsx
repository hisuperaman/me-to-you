import type { AvatarImageType } from "../types";

export default function AvatarImage({
    avatar
}: AvatarImageType) {
    return (
        <img src={`/avatars/${avatar}.png`} alt={`${avatar}`} />
    )
}