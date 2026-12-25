import { AuthPanel } from "@/features/auth/auth-panel";
import { LoginForm } from "@/features/auth/login-form";

export const metadata = { title: "Login" };

export default function Page() {
  return (
    <AuthPanel branded title="Sign in" description="Use your account email and password.">
      <LoginForm />
    </AuthPanel>
  );
}
