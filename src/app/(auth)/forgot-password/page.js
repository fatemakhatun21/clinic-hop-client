import { AuthPanel } from "@/features/auth/auth-panel";
import { ForgotPasswordForm } from "@/features/auth/forgot-password-form";

export const metadata = { title: "Forgot password" };

export default function Page() {
  return (
    <AuthPanel title="Forgot password?" description="Enter the email address associated with your account.">
      <ForgotPasswordForm />
    </AuthPanel>
  );
}
