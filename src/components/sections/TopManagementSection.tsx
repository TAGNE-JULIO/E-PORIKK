"use client";

import Image from "next/image";
import { useCallback, useState } from "react";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { LeaderSocialLinks } from "@/components/ui/LeaderSocialLinks";
import { useLocale } from "@/context/LocaleContext";
import { usePublishedPublications } from "@/hooks/usePublishedPublications";
import { formatCalendarDate } from "@/lib/date-format";

function splitName(full: string) {
  const parts = full.trim().split(/\s+/);
  if (parts.length <= 1) return { given: parts[0] ?? "", family: "" };
  const family = parts[parts.length - 1] ?? "";
  const given = parts.slice(0, -1).join(" ");
  return { given, family: family.toUpperCase() };
}

function badgeName(full: string) {
  const { given, family } = splitName(full);
  return family ? `${given} ${family}` : given;
}

function QuoteIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className} fill="currentColor">
      <path d="M4.5 5C3 7 2.5 9.5 3 12c2-.5 3.5-2 4-4 .5-2 0-3.5-1-3zm9 0c-1.5 2-2 4.5-1.5 7 2-.5 3.5-2 4-4 .5-2 0-3.5-1-3z" />
    </svg>
  );
}

function AwardIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className} fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="8" r="6" />
      <path d="M8.5 14.5 7 22l5-3 5 3-1.5-7.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function memberWhatsapp(member: Record<string, unknown>, fallback: string) {
  return typeof member.whatsapp === "string" && member.whatsapp ? member.whatsapp : fallback;
}

function memberLinkedin(member: Record<string, unknown>) {
  return typeof member.linkedin === "string" ? member.linkedin : undefined;
}

type LeadershipMemberCard = {
  shortName: string;
  name: string;
  role: string;
  roleBadge: string;
  image?: string;
  bio: string;
  credential: string;
  linkedin: string;
  eventDate?: string;
  whatsapp?: string;
};

export function TopManagementSection() {
  const { t } = useLocale();
  const lm = t.about.leadership;
  const publishedMembers = usePublishedPublications("board");
  const members: LeadershipMemberCard[] = [
    ...publishedMembers.map((publishedMember): LeadershipMemberCard => ({
      shortName: publishedMember.title.split(/\s+/)[0] ?? publishedMember.title,
      name: publishedMember.title,
      role: publishedMember.role,
      roleBadge: /parrain/i.test(publishedMember.role)
        ? "PARRAIN"
        : /président|president/i.test(publishedMember.role)
          ? "PRÉS."
          : "",
      image: publishedMember.imageUrl || undefined,
      bio: publishedMember.body || publishedMember.summary,
      credential: `Profil E-PORIKK · ${publishedMember.role}`,
      linkedin: "",
      eventDate: publishedMember.eventDate,
    })),
    ...lm.members,
  ].sort((a, b) => {
    const priority = (member: LeadershipMemberCard) => {
      const text = `${member.role} ${member.name}`;
      if (/parrain/i.test(text)) return 0;
      if (/président|president/i.test(text)) return 1;
      return 2;
    };
    return priority(a) - priority(b);
  });
  const [active, setActive] = useState(() => {
    const sponsorIndex = members.findIndex((member) => /parrain/i.test(member.role));
    if (sponsorIndex >= 0) return sponsorIndex;

    const presidentIndex = members.findIndex((member) => /président|president/i.test(`${member.role} ${member.name}`));
    return presidentIndex >= 0 ? presidentIndex : 0;
  });
  const member = members[active] ?? members[0];

  const onSelect = useCallback((index: number) => {
    setActive(index);
  }, []);

  if (!member) return null;

  const { given, family } = splitName(member.name);
  const credential =
    "credential" in member && typeof member.credential === "string" ? member.credential : null;
  const waPhone = memberWhatsapp(member as Record<string, unknown>, t.executiveBoard.defaultWhatsApp);
  const linkedin = memberLinkedin(member as Record<string, unknown>);

  return (
    <section
      className="section-y border-t border-ink/8 bg-paper-2"
      id="direction"
      aria-labelledby="top-management-title"
    >
      <div className="mx-auto w-[95%] px-2 sm:px-4 lg:px-6">
        <header className="mx-auto mb-14 w-full max-w-5xl text-center lg:mb-16">
          <SectionEyebrow className="justify-center">{lm.sectionLabel}</SectionEyebrow>
          <h2
            id="top-management-title"
            className="font-display text-[clamp(1.85rem,4.5vw,2.75rem)] leading-[1.05] text-gi-deep dark:text-gi"
          >
            {lm.title}
          </h2>
          <p className="prose-lead mt-4">{lm.subtitle}</p>
        </header>

        <div className="relative min-h-[480px] lg:min-h-[550px]">
          <div className="grid items-center gap-12 lg:grid-cols-[420px_1fr] lg:gap-16">
            <div className="relative mx-auto w-full max-w-[420px] lg:mx-0">
              <div className="card-panel relative aspect-[4/5] overflow-hidden border border-ink/10 dark:border-white/10 shadow-[0_20px_45px_-32px_rgba(0,0,0,0.55)]">
                {member.image ? (
                  <Image
                    key={member.image}
                    src={member.image}
                    alt={member.name}
                    width={900}
                    height={1125}
                    className="h-full w-full object-cover object-top"
                    sizes="(max-width: 1024px) 90vw, 420px"
                    priority={active === 0}
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-kraft font-display text-5xl text-gi-deep dark:text-gi">
                    {family.slice(0, 2) || given.slice(0, 2)}
                  </div>
                )}
                <div className="absolute bottom-0 left-0 right-0 bg-[#0b4a28]/92 px-6 py-5 text-white backdrop-blur-sm">
                  {member.roleBadge ? (
                    <p className="font-display text-[0.65rem] font-black tracking-[0.28em] text-[#b8e986] uppercase">
                      {member.roleBadge}
                    </p>
                  ) : null}
                  <p className="font-display text-lg font-bold text-white">{badgeName(member.name)}</p>
                </div>
              </div>
            </div>

            <div id="tm-panel" role="tabpanel" aria-labelledby={`tm-tab-${active}`} className="flex flex-col">
              <div key={member.name} className="motion-safe:animate-[fadeIn_0.4s_ease-out]">
                <div className="mb-6 h-0.5 w-16 bg-orange" aria-hidden />
                <h3 className="font-display text-3xl font-bold leading-[1.1] text-ink sm:text-4xl md:text-5xl">
                  {given}{" "}
                  {family ? <span className="font-normal text-gi">{family}</span> : null}
                </h3>
                <p className="mt-4 inline-flex rounded-md border border-gi/20 bg-gi/8 px-3 py-1.5 text-sm font-bold uppercase text-gi-deep dark:text-gi">
                  {member.role}
                </p>
                {"eventDate" in member && member.eventDate ? (
                  <p className="mt-2 text-sm text-ink-soft">Date : {formatCalendarDate(member.eventDate)}</p>
                ) : null}

                <div className="relative mb-8 mt-8">
                  <QuoteIcon className="pointer-events-none absolute -left-1 -top-6 h-10 w-10 text-orange/30" />
                  <p className="relative text-base leading-relaxed text-ink-soft md:text-lg">{member.bio}</p>
                </div>

                {credential ? (
                  <div className="inline-flex items-center gap-3 rounded-lg border border-ink/10 dark:border-white/10 bg-paper dark:bg-paper-3 px-5 py-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gi-deep text-white">
                      <AwardIcon className="h-4 w-4" />
                    </div>
                    <span className="text-sm font-semibold text-ink-soft">{credential}</span>
                  </div>
                ) : null}

                <LeaderSocialLinks
                  name={member.name}
                  contactName={member.shortName}
                  linkedin={linkedin}
                  whatsapp={waPhone}
                  whatsappMessage={t.executiveBoard.whatsappMessage}
                  linkedinLabel={lm.linkedinCta}
                  whatsappLabel={lm.whatsappCta}
                  className={credential ? "mt-5" : "mt-8"}
                />
              </div>
            </div>
          </div>

          <div className="mt-14 flex flex-wrap justify-center gap-4 lg:mt-16" role="tablist" aria-label={lm.title}>
            {members.map((m, i) => {
              const selected = active === i;
              return (
                <button
                  key={m.name}
                  type="button"
                  role="tab"
                  id={`tm-tab-${i}`}
                  aria-selected={selected}
                  aria-controls="tm-panel"
                  onClick={() => onSelect(i)}
                  className={`group flex flex-col items-center transition-opacity focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gi ${
                    selected ? "opacity-100" : "opacity-45 hover:opacity-100"
                  }`}
                >
                  <div
                    className={`mb-2 h-16 w-16 overflow-hidden rounded-lg border-2 transition-colors ${
                      selected ? "border-orange" : "border-ink/15"
                    }`}
                  >
                    {m.image ? (
                      <Image
                        src={m.image}
                        alt=""
                        width={128}
                        height={128}
                        className="h-full w-full object-cover object-top"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-kraft font-display text-xs text-gi-deep dark:text-gi">
                        {m.shortName.slice(0, 2).toUpperCase()}
                      </div>
                    )}
                  </div>
                  <p
                    className={`font-display text-[10px] font-bold uppercase tracking-[0.18em] ${
                      selected ? "text-gi-deep dark:text-gi" : "text-ink-soft"
                    }`}
                  >
                    {m.shortName}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
