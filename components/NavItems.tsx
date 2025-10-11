"use client"
import { cn } from "@/utils/tailwindMerge";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { label: "Quiz Generator", href: "/quiz-form" },
  { label: "About", href: "/about" },
];

const NavItems = () => {
    const pathname = usePathname()
  return (
    <nav className="flex items-center gap-4">
        {navItems.map(({ label, href }) => (
            <Link key={label} href={href} className={cn(pathname === href && 'text-primary font-semibold')}>
                {label}
            </Link>
        ))}
    </nav>
  )
}

export default NavItems
