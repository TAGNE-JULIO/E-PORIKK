"use client";

import { MembershipWelcomeForm } from "@/components/membership/MembershipWelcomeForm";
import { JoinPageShell } from "@/components/membership/JoinPageShell";
import { useLocale } from "@/context/LocaleContext";

export default function JoinWelcomePage() {
  const { t } = useLocale();

  return (
    <JoinPageShell step={2} title={t.membership.welcomeTitle} intro={t.membership.welcomeIntro}>
      <MembershipWelcomeForm />
    </JoinPageShell>
  );
}
