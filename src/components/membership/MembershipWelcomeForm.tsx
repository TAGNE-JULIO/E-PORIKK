"use client";

import Link from "next/link";
import { FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ApiError, claimMembership } from "@/lib/api";
import { MEMBERSHIP_CLAIM_KEY, saveToken } from "@/lib/storage";
import { useSessionItem } from "@/hooks/useClientStorage";
import { useLocale } from "@/context/LocaleContext";
import { PasswordInput, PrimaryButton } from "@/components/forms/FormControls";
import { JoinFormSheet } from "@/components/membership/JoinFormSheet";

export function MembershipWelcomeForm() {
  const { t } = useLocale();
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const token = useSessionItem(MEMBERSHIP_CLAIM_KEY);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!token) router.replace("/rejoindre");
  }, [token, router]);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setError(null);
    if (password.length < 10) {
      setError(t.membership.passwordTooShort);
      return;
    }
    if (password !== confirm) {
      setError(t.membership.passwordMismatch);
      return;
    }
    if (!token) return;

    setLoading(true);
    try {
      const result = await claimMembership(token, password);
      saveToken(result.accessToken);
      router.push("/rejoindre/paiement");
    } catch (e) {
      setError(e instanceof ApiError ? e.message : t.membership.errorGeneric);
    } finally {
      setLoading(false);
    }
  }

  if (!token) return null;

  return (
    <JoinFormSheet>
      <form onSubmit={handleSubmit} className="contents">
        <PasswordInput
          label={t.membership.password}
          hint={t.membership.passwordHint}
          showLabel={t.login.showPassword}
          hideLabel={t.login.hidePassword}
          required
          minLength={10}
          autoComplete="new-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <PasswordInput
          label={t.membership.passwordConfirm}
          showLabel={t.login.showPassword}
          hideLabel={t.login.hidePassword}
          required
          minLength={10}
          autoComplete="new-password"
          value={confirm}
          onChange={(e) => setConfirm(e.target.value)}
        />

        {error ? (
          <p className="sm:col-span-2 border border-red-400/40 bg-red-50 px-4 py-3 font-hand text-sm text-red-900" role="alert">
            {error}
          </p>
        ) : null}

        <div className="mt-2 flex flex-wrap items-center gap-4 sm:col-span-2">
          <PrimaryButton loading={loading} variant="gi" style={{ rotate: "-1deg" }}>
            {loading ? t.membership.creating : t.membership.createAccount}
          </PrimaryButton>
          <Link href="/rejoindre" className="font-hand text-base text-gi-ink underline-offset-2 hover:underline">
            {t.membership.editApplication}
          </Link>
        </div>
      </form>
    </JoinFormSheet>
  );
}
