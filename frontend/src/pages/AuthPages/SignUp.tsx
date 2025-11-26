import AuthLayout from "./AuthPageLayout";
import SignUpForm from "../../components/auth/SignUpForm";
import PageMeta from "../../components/common/PageMeta";
export default function SignUp() {
  return (
    <>
      <PageMeta title="Sign Up - Gestion De Cabinet ISIMM" description="Create an account to manage your cabinet efficiently." />
      <AuthLayout>
        <SignUpForm />
      </AuthLayout>
    </>
  );
}
