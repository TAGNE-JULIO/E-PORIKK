"use client";

import { MembershipPaymentForm } from "@/components/membership/MembershipPaymentForm";
import { JoinPageShell } from "@/components/membership/JoinPageShell";
import { useLocale } from "@/context/LocaleContext";

export default function JoinPaymentPage() {
  const { t } = useLocale();

  return (
    <JoinPageShell step={3} title={t.membership.paymentTitle} intro={t.membership.paymentIntro}>
      <MembershipPaymentForm />
    </JoinPageShell>
  );
}
