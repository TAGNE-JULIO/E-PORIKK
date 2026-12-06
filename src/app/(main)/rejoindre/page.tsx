"use client";

import { MembershipStepOneForm } from "@/components/membership/MembershipStepOneForm";
import { JoinPageShell } from "@/components/membership/JoinPageShell";
import { useLocale } from "@/context/LocaleContext";

export default function JoinPage() {
  const { t } = useLocale();

  return (
    <JoinPageShell step={1} title={t.membership.joinPageTitle} intro={t.membership.joinIntro}>
      <MembershipStepOneForm />
    </JoinPageShell>
  );
}
