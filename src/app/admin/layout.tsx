import type { Metadata } from "next";
import { AdminNav } from "@/components/AdminNav";
import { getCurrentAdmin } from "@/lib/auth";

export const metadata: Metadata = { robots: { index: false, follow: false } };

export const dynamic = "force-dynamic";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const admin = await getCurrentAdmin();
  if (!admin) return <div className="admin-shell min-h-screen">{children}</div>;
  return (
    <div className="admin-shell flex min-h-screen flex-col lg:flex-row">
      <AdminNav email={admin.email} />
      <div className="flex-1 overflow-x-hidden">{children}</div>
    </div>
  );
}
