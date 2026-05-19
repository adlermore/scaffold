import type { Metadata } from "next";
import { Suspense } from "react";
import { RegisterForm } from "@/components/forms/register-form";
import { GoogleSignInButton } from "@/components/forms/google-sign-in-button";

export const metadata: Metadata = { title: "Create account" };

export default function RegisterPage() {
  return (
    <>
      <div className="mb-8 text-center">
        <h1 className="text-2xl font-semibold tracking-tight">
          Create your account
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Start transforming your Instagram in seconds.
        </p>
      </div>
      <div className="space-y-5">
        <GoogleSignInButton />
        <Suspense fallback={null}>
          <RegisterForm />
        </Suspense>
      </div>
    </>
  );
}
