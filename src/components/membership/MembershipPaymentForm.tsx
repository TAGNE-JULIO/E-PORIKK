"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { ApiError, startMembershipPayment } from "@/lib/api";
import { normalizePhoneCm } from "@/lib/phone";
import { useHasAccessToken } from "@/hooks/useClientStorage";
import { useLocale } from "@/context/LocaleContext";
import { Field, PrimaryButton, SelectInput, TextInput } from "@/components/forms/FormControls";
import { JoinFormSheet } from "@/components/membership/JoinFormSheet";

export function MembershipPaymentForm() {
  const { t } = useLocale();
  const [msisdn, setMsisdn] = useState("");
  const [operateur, setOperateur] = useState<"MTN" | "ORANGE">("MTN");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const loggedIn = useHasAccessToken();

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setError(null);
    setSuccess(null);
    setLoading(true);
    try {
      const result = await startMembershipPayment(
        { msisdn: normalizePhoneCm(msisdn), operateur },
        crypto.randomUUID(),
      );
      setSuccess(result.message ?? t.membership.paymentStarted);
    } catch (e) {
      setError(e instanceof ApiError ? e.message : t.membership.errorGeneric);
    } finally {
      setLoading(false);
    }
  }

  if (!loggedIn) {
    return (
      <JoinFormSheet>
        <div className="sm:col-span-2 space-y-4">
          <p className="text-lg text-ink-soft">{t.membership.paymentLoginRequired}</p>
          <Link
            href="/connexion?next=/rejoindre/paiement"
            className="font-display inline-block bg-gi px-6 py-3.5 text-lg text-ink shadow-[0_9px_0_-2px_rgba(20,27,38,0.45)]"
            style={{ rotate: "-1deg" }}
          >
            {t.login.submit}
          </Link>
        </div>
      </JoinFormSheet>
    );
  }

  return (
    <JoinFormSheet>
      <form onSubmit={handleSubmit} className="contents">
        <Field label={t.membership.operator}>
          <SelectInput value={operateur} onChange={(e) => setOperateur(e.target.value as "MTN" | "ORANGE")}>
            <option value="MTN">MTN Mobile Money</option>
            <option value="ORANGE">Orange Money</option>
          </SelectInput>
        </Field>
        <Field label={t.membership.paymentPhone} labelAside={t.membership.phoneHint}>
          <TextInput
            required
            type="tel"
            placeholder={t.membership.phonePlaceholder}
            value={msisdn}
            onChange={(e) => setMsisdn(e.target.value)}
          />
        </Field>

        {error ? (
          <p className="sm:col-span-2 border border-red-400/40 bg-red-50 px-4 py-3 font-hand text-sm text-red-900" role="alert">
            {error}
          </p>
        ) : null}
        {success ? (
          <p className="sm:col-span-2 border border-gi-ink/30 bg-gi/20 px-4 py-3 text-sm text-gi-ink" role="status">
            {success}
          </p>
        ) : null}

        <div className="mt-4 sm:col-span-2">
          <PrimaryButton loading={loading} variant="gi" style={{ rotate: "-1deg" }}>
            {t.membership.payFees}
          </PrimaryButton>
        </div>
      </form>
    </JoinFormSheet>
  );
}
