import { AuthPanel } from "@/features/auth/auth-panel";
import { RegisterForm } from "@/features/auth/register-form";

export const metadata = { title: "Register" };

export default function Page() {
  return (
    <AuthPanel branded title="Create an account" description="Choose a patient or doctor account and enter your profile details." wide>
      <RegisterForm />
    </AuthPanel>
  );
}
