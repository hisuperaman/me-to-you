import type { FormPaneContainerType } from "../../../types";

export default function FormPaneContainer({
    title,
    children
}: FormPaneContainerType) {
    return (
        <div className="p-12 flex flex-col gap-16 w-full">
            <div>
                <p className="text-semibold text-4xl">{title}</p>
            </div>

            <div className="flex flex-col gap-4 w-full">
                {children}
            </div>
        </div>
    )
}