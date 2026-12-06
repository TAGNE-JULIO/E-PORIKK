"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { ApiError, requestPasswordCode } from "@/lib/api";
import { JoinCtaSection } from "@/components/home/JoinCtaSection";
import { SiteContainer } from "@/components/layout/SiteContainer";
import { PrimaryButton, TextInput } from "@/components/forms/FormControls";
import { useLocale } from "@/context/LocaleContext";

export default function ForgotPasswordPage() {
  const { t } = useLocale();
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setError(null);
    setSuccess(false);
    setLoading(true);
    try {
      await requestPasswordCode(email);
      setSuccess(true);
    } catch (e) {
      setError(e instanceof ApiError ? e.message : t.forgotPassword.errorGeneric);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <section className="section-y-tight bg-paper-2">
        <SiteContainer narrow>
          <h1 className="font-display text-[clamp(1.75rem,4vw,2.5rem)] tracking-[-0.02em] text-gi-deep">
            {t.forgotPassword.title}
          </h1>
          <p className="prose-lead mt-3 sm:mt-4">{t.forgotPassword.intro}</p>

          <form onSubmit={handleSubmit} className="card-panel mt-8 space-y-6 p-6 sm:mt-10 sm:p-8">
            <div>
              <label htmlFor="forgot-email" className="font-display text-sm font-bold text-ink">
                {t.forgotPassword.email}
              </label>
              <TextInput
                id="forgot-email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            {error ? (
              <p className="border border-red-400/40 bg-red-50 px-4 py-3 text-sm text-red-900" role="alert">
                {error}
              </p>
            ) : null}
            {success ? (
              <p className="border border-gi-ink/30 bg-gi/20 px-4 py-3 text-sm text-gi-ink" role="status">
                {t.forgotPassword.success}
              </p>
            ) : null}

            <PrimaryButton loading={loading} className="w-full sm:w-auto">
              {t.forgotPassword.submit}
            </PrimaryButton>
            <p>
              <Link href="/connexion" className="text-sm text-gi-ink underline-offset-2 hover:underline">
                {t.forgotPassword.back}
              </Link>
            </p>
          </form>
        </SiteContainer>
      </section>
      <JoinCtaSection />
    </>
  );
}
