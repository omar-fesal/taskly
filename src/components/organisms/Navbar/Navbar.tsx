import React from "react"
import Link from "next/link"
import Image from "next/image"

import {
    NavigationMenu,
    NavigationMenuItem,
    NavigationMenuLink,
    NavigationMenuList,
    navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu"

export default function Navbar() {
    return (
        <nav className="bg-accent shadow">
            <div className="container mx-auto flex items-center justify-between">
                <Link href="/" className="flex items-center gap-2 ">
                    <Image
                        src="/logo.png"
                        alt="Taskly Logo"
                        width={100}
                        height={80}
                    />

                </Link>

            </div>
        </nav>
    )
}