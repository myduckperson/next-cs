import { redirect } from "next/navigation";
import Link from "next/link";
import { cookies } from "next/headers";
import { getAuthCookieName, verifyToken } from "@/lib/auth";

export default async function ProfilePage() {
  const cookieStore = await cookies();
  const token = cookieStore.get(getAuthCookieName())?.value;
  const user = token ? await verifyToken(token) : null;

  if (!user) {
    redirect("/login");
  }

  return (
    <div className="max-w-2xl mx-auto p-6 pb-24">
      <p className="text-sm text-[var(--night)]/70 mb-6">
        <Link href="/" className="underline text-[var(--blue)] hover:no-underline">
          ← Back to home
        </Link>
      </p>

      <article className="rounded-xl shadow-lg bg-[var(--beige)] p-8">
        <h1 className="text-3xl font-semibold text-[var(--night)] tracking-tight">
          Profile
        </h1>
        <p className="mt-2 text-lg text-[var(--night)]/80">
          Your account details.
        </p>

        <dl className="mt-8 space-y-4 text-[var(--night)]">
          <div>
            <dt className="text-sm font-medium text-[var(--night)]/70">Name</dt>
            <dd className="mt-1 text-lg">{user.name}</dd>
          </div>
          <div>
            <dt className="text-sm font-medium text-[var(--night)]/70">Email</dt>
            <dd className="mt-1 text-lg">{user.email}</dd>
          </div>
        </dl>
      </article>
    </div>
  );
}
