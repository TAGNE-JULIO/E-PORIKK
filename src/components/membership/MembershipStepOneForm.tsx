"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { applyForMembership, ApiError, type MembershipApplyInput } from "@/lib/api";
import { ENSPY_DEPARTMENTS } from "@/lib/departments";
import { normalizePhoneCm } from "@/lib/phone";
import { MEMBERSHIP_CLAIM_KEY, MEMBERSHIP_DRAFT_KEY, writeSession } from "@/lib/storage";
import { useLocale } from "@/context/LocaleContext";
import { Field, PrimaryButton, SelectInput, TextInput } from "@/components/forms/FormControls";
import { JoinFormSheet } from "@/components/membership/JoinFormSheet";

type StepOneDraft = Omit<MembershipApplyInput, "sex"> & { sex: "" | "H" | "F" };

const defaultDraft: StepOneDraft = {
  firstName: "",
  lastName: "",
  birthDate: "",
  level: "",
  matricule: "",
  email: "",
  phone: "",
  sex: "",
  department: "",
};

function readDraft(): StepOneDraft {
  if (typeof window === "undefined") return defaultDraft;
  try {
    const raw = sessionStorage.getItem(MEMBERSHIP_DRAFT_KEY);
    if (!raw) return defaultDraft;
    return { ...defaultDraft, ...JSON.parse(raw) };
  } catch {
    return defaultDraft;
  }
}

function hasDraftData(form: StepOneDraft) {
  return Boolean(form.email || form.lastName || form.firstName);
}

export function MembershipStepOneForm() {
  const { t } = useLocale();
  const router = useRouter();
  const [form, setForm] = useState<StepOneDraft>(() => readDraft());
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function update<K extends keyof StepOneDraft>(key: K, value: StepOneDraft[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setError(null);
    setLoading(true);
    if (form.sex !== "H" && form.sex !== "F") {
      setError(t.membership.choose);
      setLoading(false);
      return;
    }
    const sex = form.sex;
    const payload: MembershipApplyInput = {
      ...form,
      sex,
      matricule: form.matricule?.trim() || "",
      phone: normalizePhoneCm(form.phone).replace(/^237/, ""),
      level: String(form.level),
    };
    writeSession(MEMBERSHIP_DRAFT_KEY, JSON.stringify(payload));

    try {
      const { token } = await applyForMembership(payload);
      writeSession(MEMBERSHIP_CLAIM_KEY, token);
      router.push("/rejoindre/bienvenue");
    } catch (e) {
      setError(e instanceof ApiError ? e.message : t.membership.errorGeneric);
    } finally {
      setLoading(false);
    }
  }

  const submitLabel = hasDraftData(form) ? t.membership.saveApplication : t.membership.continue;

  return (
    <JoinFormSheet>
      <form onSubmit={handleSubmit} className="contents">
        <datalist id="gi-departments">
          {ENSPY_DEPARTMENTS.map((d) => (
            <option key={d} value={d} />
          ))}
        </datalist>

        <Field label={t.membership.lastName}>
          <TextInput
            required
            autoComplete="family-name"
            maxLength={120}
            value={form.lastName}
            onChange={(e) => update("lastName", e.target.value)}
          />
        </Field>
        <Field label={t.membership.firstName}>
          <TextInput
            required
            autoComplete="given-name"
            maxLength={120}
            value={form.firstName}
            onChange={(e) => update("firstName", e.target.value)}
          />
        </Field>
        <Field label={t.membership.birthDate}>
          <TextInput
            required
            type="date"
            autoComplete="bday"
            value={form.birthDate}
            onChange={(e) => update("birthDate", e.target.value)}
          />
        </Field>
        <Field label={t.membership.level}>
          <SelectInput required value={form.level} onChange={(e) => update("level", e.target.value)}>
            <option value="" disabled>
              {t.membership.choose}
            </option>
            {[1, 2, 3, 4, 5].map((n) => (
              <option key={n} value={String(n)}>
                {n}
              </option>
            ))}
          </SelectInput>
        </Field>
        <Field label={t.membership.sex}>
          <SelectInput required value={form.sex} onChange={(e) => update("sex", e.target.value as "H" | "F")}>
            <option value="" disabled>
              {t.membership.choose}
            </option>
            <option value="H">{t.membership.sexM}</option>
            <option value="F">{t.membership.sexF}</option>
          </SelectInput>
        </Field>
        <Field label={t.membership.matricule}>
          <TextInput maxLength={40} value={form.matricule ?? ""} onChange={(e) => update("matricule", e.target.value)} />
        </Field>
        <Field label={t.membership.email}>
          <TextInput
            required
            type="email"
            autoComplete="email"
            inputMode="email"
            maxLength={254}
            value={form.email}
            onChange={(e) => update("email", e.target.value)}
          />
        </Field>
        <Field label={t.membership.phone} labelAside={t.membership.phoneHint}>
          <TextInput
            required
            type="tel"
            inputMode="tel"
            placeholder={t.membership.phonePlaceholder}
            autoComplete="tel-national"
            value={form.phone}
            onChange={(e) => update("phone", e.target.value)}
          />
        </Field>
        <Field label={t.membership.department} fullWidth>
          <TextInput
            required
            list="gi-departments"
            maxLength={120}
            value={form.department}
            onChange={(e) => update("department", e.target.value)}
          />
        </Field>

        {error ? (
          <p className="sm:col-span-2 border border-red-400/40 bg-red-50 px-4 py-3 font-hand text-sm text-red-900" role="alert">
            {error}
          </p>
        ) : null}

        <div className="mt-4 sm:col-span-2">
          <PrimaryButton loading={loading} variant="gi" style={{ rotate: "-1deg" }}>
            {loading ? t.membership.sending : submitLabel}
          </PrimaryButton>
        </div>
      </form>
    </JoinFormSheet>
  );
}
