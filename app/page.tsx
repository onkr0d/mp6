'use client'

import { useSession, signIn, signOut } from "next-auth/react"
import Image from "next/image"

export default function Home() {
    const { data: session, status } = useSession()

    if (status === "loading") {
        return (
            <div className="flex min-h-screen items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900 mx-auto mb-2"></div>
                    <p>Loading...</p>
                </div>
            </div>
        )
    }

    return (
        <div className="min-h-screen flex items-center justify-center p-8">
            {!session ? (
                <div className="text-center space-y-6">
                    <h1 className="text-2xl font-bold">Sign In</h1>
                    <button
                        onClick={() => signIn("google")}
                        className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
                    >
                        Sign in with Google
                    </button>
                </div>
            ) : (
                <div className="text-center space-y-6">
                    <h1 className="text-2xl font-bold">Welcome back!</h1>
                    <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg space-y-4">
                        {session.user?.image && (
                            <Image
                                src={session.user.image}
                                alt="Profile picture"
                                width={80}
                                height={80}
                                className="rounded-full mx-auto"
                            />
                        )}
                        <div className="space-y-2">
                            <h2 className="text-xl font-semibold">{session.user?.name}</h2>
                            <p className="text-gray-600 dark:text-gray-400">{session.user?.email}</p>
                        </div>
                    </div>
                    <button
                        onClick={() => signOut()}
                        className="bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-700 transition-colors"
                    >
                        Sign out
                    </button>
                </div>
            )}
        </div>
    )
}
