import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { dashboardSignInHref } from "@/lib/dashboard/sign-in-path";
import { authOptions } from "@/app/api/auth/[...nextauth]/options";

export const dynamic = "force-dynamic";

export default async function TelegramDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getServerSession(authOptions);
  if (!session?.user) redirect(dashboardSignInHref("/dashboard/telegram"));
  if (session.user.role !== "ADMIN") redirect("/");
  return children;
}
