import AuthLayout from "./AuthPageLayout";
import SignInForm from "../../components/auth/SignInForm";
import PageMeta from "../../components/common/PageMeta";
export default function SignIn() {
  return (
    <>
      <PageMeta title="Sign In - Gestion De Cabinet ISIMM" description="Sign in to your account to manage your cabinet efficiently." />
      <AuthLayout>
        <SignInForm />
      </AuthLayout>
    </>
  );
}
