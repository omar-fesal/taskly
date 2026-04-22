import Link from "next/link"
import Image from "next/image"
export function Logo() {
  return (
     <Link href="/" className="flex items-center gap-2 ">
                    <Image
                        src="/logo.png"
                        alt="Taskly Logo"
                        width={100}
                        height={80}
                    />

                </Link>
  )
}