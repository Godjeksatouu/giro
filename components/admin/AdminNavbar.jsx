'use client'
import Link from "next/link"
import Image from "next/image"

const AdminNavbar = () => {


    return (
        <div className="flex items-center justify-between px-12 py-3 border-b border-slate-200 transition-all">
            <Link href="/" className="relative flex items-center">
                <Image
                    src="https://res.cloudinary.com/dhdbxilef/image/upload/v1783076541/Untitled_design_rcxckk.png"
                    alt="Giro"
                    width={120}
                    height={48}
                    className="h-12 w-auto object-contain"
                    priority
                />
                <p className="absolute text-xs font-semibold -top-1 -right-13 px-3 p-0.5 rounded-full flex items-center gap-2 text-white bg-green-500">
                    Admin
                </p>
            </Link>
            <div className="flex items-center gap-3">
                <p>Hi, Admin</p>
            </div>
        </div>
    )
}

export default AdminNavbar