// app/protected/page.tsx
import { auth } from "../auth" // your NextAuth export
import { redirect } from "next/navigation"
import Image from "next/image"

export default async function ProtectedPage() {
  const session = await auth()

  if (!session?.user) {
    // No session → kick back to home
    redirect("/")
  }

  return (
    <div className="flex flex-col items-center gap-4 mt-10">
      <Image
        src={session.user.image ?? "/default-avatar.png"}
        alt={session.user.name ?? "User"}
        width={80}
        height={80}
        className="rounded-full"
      />
      <h2 className="text-xl font-semibold">
        Welcome, {session.user.name ?? "User"}!
      </h2>
    </div>
  )
}
