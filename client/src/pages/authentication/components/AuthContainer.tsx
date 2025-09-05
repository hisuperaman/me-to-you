import type { AuthContainerType } from "../../../types";

export default function AuthContainer({
    welcomePane,
    formPane
}: AuthContainerType) {
    return (
        <div className="w-full max-w-[1280px] mx-auto h-full">

            <div className="px-[4%] py-[2%] flex min-h-screen gap-1 h-full">
                <div className="basis-[50%] flex-grow bg-surface rounded-l-xl hidden md:flex">
                    {welcomePane}
                </div>
                <div className="flex basis-[50%] flex-grow bg-surface rounded-xl md:rounded-r-xl md:rounded-l-none">
                    {formPane}

                </div>

            </div>
        </div>
    )
}