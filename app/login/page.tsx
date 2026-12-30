import type { Metadata } from "next";
import { LoginView } from "@/src/components/auth/LoginView";

export const metadata: Metadata = {
  title: "Iniciar sesión | ZENTRIX",
  description:
    "Accede de forma segura al portal de clientes e ingeniería de ZENTRIX.",
};

export default function LoginPage() {
  return <LoginView />;
}
