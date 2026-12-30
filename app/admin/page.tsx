import { Suspense } from "react";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getCurrentAdminSession } from "@/src/lib/adminAuth";
import { readAdminWorkspace } from "@/src/lib/adminStore";
import { AdminDashboard } from "@/src/components/admin/AdminDashboard";

export const metadata: Metadata = {
  title: "Panel de Administrador | ZENTRIX",
  description:
    "Consola administrativa de ZENTRIX protegida con MFA para gestionar empresas registradas, solicitudes de software y proyectos personales.",
  robots: { index: false, follow: false },
};

async function ProtectedAdminContent() {
  const session = await getCurrentAdminSession();
  if (!session) {
    redirect("/login");
  }

  const initialData = await readAdminWorkspace();
  return <AdminDashboard user={session} initialData={initialData} />;
}

export default function AdminPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-zentrix-navy-deep font-mono text-xs uppercase tracking-[0.2em] text-white/70">
          Verificando sesión MFA de ZENTRIX...
        </div>
      }
    >
      <ProtectedAdminContent />
    </Suspense>
  );
}
