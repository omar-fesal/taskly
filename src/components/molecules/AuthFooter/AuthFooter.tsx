import Link from "next/link"

export function AuthFooter() {
    return (
        <p className="text-center text-sm text-slate-500">
            Already have an account?{" "}
            <Link href="/login" className="font-semibold text-[#0B5ED7]">
                Log in
            </Link>
        </p>
    )
}