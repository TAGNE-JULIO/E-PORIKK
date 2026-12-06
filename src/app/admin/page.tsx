import { redirect } from "next/navigation";
import { AdminDashboard } from "@/components/admin/AdminDashboard";
import { isAdminAuthConfigured, isAdminAuthenticated } from "@/lib/admin-auth";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  if (!isAdminAuthConfigured() || !(await isAdminAuthenticated())) {
    redirect("/connexion?next=%2Fadmin");
  }

  return <AdminDashboard />;
}