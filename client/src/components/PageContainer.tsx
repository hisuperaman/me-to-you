import type { PageContainerType } from "../types";

export default function PageContainer({
    children
}: PageContainerType) {
    return (
        <div className="bg-background min-h-screen text-primaryText font-poppins">
            {children}
        </div>
    )
}