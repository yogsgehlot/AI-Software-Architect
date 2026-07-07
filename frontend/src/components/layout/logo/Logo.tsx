import Link from "next/link";

export default function Logo() {
    return (
        <Link
            href="/dashboard"
            className="text-xl font-bold tracking-tight"
        >
            AI Software Architect
        </Link>
    );
}