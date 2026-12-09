import { redirect } from "next/navigation";
import { PageContainer } from "@/components/layout/PageContainer";
import { AuthForm } from "@/components/auth/AuthForm";
import { safeRedirectPath } from "@/lib/redirects";
import { getSellerSession } from "@/lib/session";

export const metadata = {
  title: "Sign in",
  description: "Sign in to your CampusCart account to list items and manage enquiries.",
};

export default async function LoginPage({ searchParams }) {
  const { next } = await searchParams;
  const sellerId = await getSellerSession();
  if (sellerId) redirect(safeRedirectPath(next));

  return (
    <PageContainer>
      <div className="mx-auto max-w-md py-8 sm:py-14">
        <header className="mb-7 text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--color-primary)]">
            Welcome back
          </p>
          <h1 className="mt-2 font-editorial text-3xl font-semibold tracking-tight sm:text-4xl">
            Sign in to CampusCart
          </h1>
          <p className="mt-3 text-sm text-[var(--color-text-secondary)]">
            Manage your listings, saved shortlist, and buyer enquiries.
          </p>
        </header>

        <AuthForm mode="login" next={next} />
      </div>
    </PageContainer>
  );
}
