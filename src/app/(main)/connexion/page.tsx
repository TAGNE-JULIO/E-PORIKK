"use client";

import Link from "next/link";
import { FormEvent, Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { MemberAuthShell } from "@/components/auth/MemberAuthShell";
import { PasswordInput, PrimaryButton, TextInput } from "@/components/forms/FormControls";
import { login } from "@/lib/api";
import { saveToken } from "@/lib/storage";
import { useLocale } from "@/context/LocaleContext";

const authLabelClass = "font-display text-sm font-semibold tracking-wide text-gi-deep";
const authLinkClass = "link-accent text-sm font-medium";

function safeNextPath(value: string | null) {
  return value?.startsWith("/") && !value.startsWith("//") ? value : "/";
}

function LoginForm() {
  const { t } = useLocale();
  const router = useRouter();
  const searchParams = useSearchParams();
  const next = safeNextPath(searchParams.get("next"));
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setError(null);
    setLoading(true);
    try {
      let adminResponse: Response | null = null;
      try {
        adminResponse = await fetch("/api/admin/session", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, password }),
        });
      } catch {
        adminResponse = null;
      }

      const adminResult = adminResponse
        ? ((await adminResponse.json().catch(() => ({}))) as { message?: string })
        : {};
      if (adminResponse?.ok) {
        router.replace("/admin");
        return;
      }
      if (next === "/admin") {
        throw new Error(
          adminResult.message ??
            (adminResponse ? "Identifiants administrateur incorrects." : "Connexion administrateur indisponible."),
        );
      }

      const result = await login(email, password);
      saveToken(result.accessToken);
      router.replace(next && next !== "/" ? next : "/espace-membre");
    } catch (e) {
      setError(e instanceof Error ? e.message : t.login.errorGeneric);
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label htmlFor="login-email" className={authLabelClass}>
          {t.login.email}
        </label>
        <TextInput
          id="login-email"
          type="email"
          required
          autoComplete="username"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>

      <PasswordInput
        label={t.login.password}
        showLabel={t.login.showPassword}
        hideLabel={t.login.hidePassword}
        labelClassName={authLabelClass}
        toggleClassName={authLinkClass}
        required
        autoComplete="current-password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      {error ? (
        <p className="border border-red-400/40 bg-red-50 px-4 py-3 font-hand text-sm text-red-900" role="alert">
          {error}
        </p>
      ) : null}

      <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-1">
        <PrimaryButton loading={loading}>{t.login.submit}</PrimaryButton>
        <Link href="/mot-de-passe-oublie" className={authLinkClass}>
          {t.login.forgot}
        </Link>
      </div>
    </form>
  );
}

export default function LoginPage() {
  const { t } = useLocale();

  return (
    <MemberAuthShell
      titleLead={t.login.titleLead}
      titleTrail={t.login.titleTrail}
      intro={t.login.intro}
      footer={
        <>
          {t.login.noAccount}{" "}
          <Link href="/rejoindre" className="link-accent font-semibold">
            {t.login.joinLink}
          </Link>
        </>
      }
    >
      <Suspense fallback={null}>
        <LoginForm />
      </Suspense>
    </MemberAuthShell>
  );
}
