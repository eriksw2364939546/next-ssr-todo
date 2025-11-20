import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import userAuthService from "@/src/services/server/userAuth.service";
import UserProfilePage from "@/src/modules/UserProfilePage/UserProfilePage";

export default async function DashboardPage() {
  const cookieStore = await cookies();
  const token = cookieStore.get("auth_token");

  if (!token) {
    redirect("/login");
  }

  let userData = null;

  try {
    const result = await userAuthService.verify();
    console.log("=== VERIFY RESULT ===");
    console.log("Full result:", result);
    console.log("Client:", result.client);
    console.log("Client email:", result.client?.email);
    userData = result.client;
  } catch (error) {
    console.error("Failed to fetch user data:", error);
    redirect("/login");
  }

  return <UserProfilePage user={userData} />;
}