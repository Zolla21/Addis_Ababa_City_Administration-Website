import { redirect } from "next/navigation";

import { getSessionUser } from "@/lib/auth";
import DashboardNavigation from "@/components/DashboardNavigation";
import DashboardSessionGuard from "@/components/DashboardSessionGuard";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getSessionUser();

  if (!user) {
    redirect("/login");
  }

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#F4F7F9] text-[#1F2937]">
      <DashboardSessionGuard />
      <DashboardNavigation user={user} />

      <main className="min-h-screen min-w-0 lg:pl-72">
        <div className="mx-auto w-full max-w-[1480px] min-w-0 px-3 py-4 sm:px-5 sm:py-5 lg:px-6 lg:py-6">
          <div className="min-w-0">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
}
