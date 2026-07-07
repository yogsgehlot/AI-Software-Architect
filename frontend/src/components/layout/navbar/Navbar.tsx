"use client";

import ThemeSwitcher from "../theme/ThemeSwitcher";
import UserMenu from "../user-menu/UserMenu";

export default function Navbar() {
    return (
        <header className="flex h-16 items-center justify-between border-b bg-background px-6">
            <div>
                <h2 className="text-lg font-semibold">
                    AI Software Architect
                </h2>
            </div>

            <div className="flex items-center gap-4">
                <ThemeSwitcher />
                <UserMenu />
            </div>
        </header>
    );
}