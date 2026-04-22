import React from 'react'

interface PasswordRulesProps {
    password: string
}

export function PasswordRules({ password }: PasswordRulesProps) {
    const hasMinLength = password.length >= 8
    const hasMixedCaseAndDigit =
        /[A-Z]/.test(password) && /[a-z]/.test(password) && /\d/.test(password)
    const hasSpecialChar = /[^A-Za-z0-9]/.test(password)

    const Item = ({
        ok,
        text,
    }: {
        ok: boolean
        text: string
    }) => (
        <div className="flex items-center gap-2 text-xs text-slate-600">
            <span
                className={`inline-block h-3 w-3 rounded-full border ${ok ? "bg-green-500 border-green-500" : "border-slate-400"
                    }`}
            />
            <span>{text}</span>
        </div>
    )

    return (
        <div className="space-y-2 rounded-md bg-[#EEF3FF] p-4">
            <Item ok={hasMinLength} text="At least 8 characters" />
            <Item ok={hasMixedCaseAndDigit} text="One uppercase, lowercase, and digit" />
            <Item ok={hasSpecialChar} text="One special character" />
        </div>
    )
}