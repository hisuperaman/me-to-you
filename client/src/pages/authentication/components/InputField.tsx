import type { KeyboardEvent } from "react";
import type { InputFieldType } from "../../../types";

export default function InputField({
    label,
    value,
    onChange,
    onEnter,
    type = 'text',
    placeholder = ''
}: InputFieldType) {
    function handleKeyDown(e: KeyboardEvent<HTMLInputElement>) {
        const key = e.key;
        if (key==='Enter') {
            onEnter?.();
        }
    }

    return (
        <label className="flex flex-col w-full">
            <p className="text-sm text-secondaryText">{label}</p>
            <input placeholder={placeholder} type={type} value={value} onKeyDown={handleKeyDown} onChange={onChange} className="p-2 w-full outline-none border-b border-border focus:border-primaryText transition" />
        </label>
    )
}