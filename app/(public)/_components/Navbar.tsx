"use client";

import Image from "next/image";
import Link from "next/link";
import Logo from "@/public/logo.svg";
import { ModeToggle } from "@/components/ui/themeToggle";
import { authClient } from "@/lib/auth-client";
import { buttonVariants } from "@/components/ui/button";
import { use } from "react";
import { UserDropdown } from "./UserDropdown";
const Navbar = () => {
    const navigationItems: { name: string; href: string }[] = [
      { name: "Home", href: "/" },
      { name: "Courses", href: "/courses" },
      { name: "Dashboard", href: "/dashboard" },
    ];

    const { data:session, isPending } = authClient.useSession();
  return (
    <header
      className="sticky top-0 z-50 w-full border-b bg-background/95
backdrop-blur-[backdrop-filter] :bg-background/60"
    >
      <div
        className="container flex min-h-16 items-center mx-auto px-4
md:px-6 lg:px-8"
      >
        <Link href="/" className="flex items-center space-x-2 mr-4">
          <Image
            src={Logo}
            alt="Logo"
            className="size-9 bg-amber-200 rounded-md"
          />
          <span className="font-bold">Shipaveda LMS. </span>
        </Link>
        {/* Desktop Navigation */}
        <nav className="hidden md:flex md:flex-1 md:justify-between md:items-center">
          <div>
            {navigationItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="px-3 py-2 transition-colors text-sm font-medium hover:text-primary"
              >
                {item.name}
              </Link>
            ))}
          </div>
          <div className="flex items-center space-x-4">
            <ModeToggle></ModeToggle>
            {isPending ? null : session ? (
              <>
                <UserDropdown
                  email={session.user.email}
                  image={session?.user.image ?? `https://avatar.vercel.sh/${session?.user.email}`}
                  name={
                    session?.user.name && session.user.name.length > 0
                      ? session.user.name
                      : session.user.email.split("@")[0]
                  }
                />
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className={buttonVariants({ variant: "secondary" })}
                >
                  Login
                </Link>
                <Link
                  href="/login"
                  className={buttonVariants({ variant: "default" })}
                >
                  Get Started
                </Link>
              </>
            )}
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
