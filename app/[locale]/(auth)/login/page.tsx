import type { Metadata } from "next";
import { LoginForm } from "@/components/forms/login-form";
import { GoogleSignInButton } from "@/components/forms/google-sign-in-button";

export const metadata: Metadata = { title: "Sign in" };

export default function LoginPage() {
  return (
    <>
      <div className="mb-8 text-center">
        <h1 className="text-2xl font-semibold tracking-tight">Welcome back</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Sign in to continue building your site.
        </p>
      </div>
      <div className="space-y-5">
        <GoogleSignInButton />
        <LoginForm />
      </div>
    </>
  );
}
