import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import userAuthService from "@/src/services/server/userAuth.service";
import DashboardPage from "@/src/modules/DashboardPage/DashboardPage";

export default async function Layout({ children }) {
  const cookieStore = await cookies();
  const token = cookieStore.get("auth_token");

  if (!token) {
    redirect("/login");
  }

  let user = null;

  try {
    const result = await userAuthService.verify();
    user = result.client;
  } catch (error) {
    console.error("Verify error:", error);
    redirect("/login");
  }

  return <DashboardPage user={user}>{children}</DashboardPage>;
}