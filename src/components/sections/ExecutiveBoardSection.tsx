"use client";

import Image from "next/image";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { useLocale } from "@/context/LocaleContext";
import { formatCalendarDate } from "@/lib/date-format";
import { whatsAppUrl } from "@/lib/whatsapp";

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className} fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

function initials(name: string) {
  return name
    .split(/\s+/)
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

type BoardMemberCard = {
  name: string;
  role: string;
  bio: string;
  image?: string;
  eventDate?: string;
  whatsapp?: string;
};

export function ExecutiveBoardSection() {
  const { t } = useLocale();
  const board = t.executiveBoard;
  const members: BoardMemberCard[] = [
    {
      name: "DJOMO NOUAYOU CELESTE BRYAN",
      role: "Président",
      bio: "Dirige le bureau exécutif et représente l'association.",
      image: "/portraits/image-president.png",
      whatsapp: "+237 692894245",
    },
    {
      name: "DJOMO KEVIN",
      role: "Vice-Président 1",
      bio: "Appuie le président dans le pilotage des activités du bureau.",
      whatsapp: "+237 680048832",
    },
    {
      name: "MEWA NGNOCHE JOYCE",
      role: "Vice-Président 2",
      bio: "Appuie la coordination et le suivi des activités du bureau.",
      whatsapp: "+237 690038953",
    },
    {
      name: "KEMGNE FOTSO CLAUDE DILAN",
      role: "Secrétaire Général",
      bio: "Assure le suivi administratif et la coordination des instances.",
      whatsapp: "+237 691262521",
    },
    {
      name: "SIEGO GUIFO MEGANE ANDREA",
      role: "Secrétaire générale adjointe",
      bio: "Appuie le secrétariat général dans le suivi des activités et des documents.",
    },
    {
      name: "KOUONTCHOU NEIM JENIFFER",
      role: "Trésorière",
      bio: "Contribue au suivi et à la transparence de la gestion financière.",
      whatsapp: "+237 641140190",
    },
    {
      name: "TALLA WAFO PAUL BALISSE",
      role: "Commissaire aux comptes 1",
      bio: "Participe au contrôle des comptes et à la transparence financière.",
    },
    {
      name: "MONDJO MONDJO IRVIN FLORAN",
      role: "Commissaire aux comptes 2",
      bio: "Participe au contrôle des comptes et à la transparence financière.",
    },
    {
      name: "TAGNE TEGUEO KUATE FREEDY-JULIO",
      role: "Censeur 1",
      bio: "Veille au respect des statuts, du règlement intérieur et des principes de l'association.",
      image: "/portraits/image-censeur.png",
      whatsapp: "+237 651581242",
    },
    {
      name: "TAGNE FOTSO ELIE",
      role: "Censeur 2",
      bio: "Contribue au suivi du respect des règles et du bon fonctionnement des instances.",
    },
    {
      name: "MONGWE KOMNANG BILL JOSE",
      role: "Conseiller",
      bio: "Apporte conseil et appui au bureau exécutif.",
    },
  ];

  return (
    <section id="bureau" className="section-y border-t border-ink/8 bg-paper" aria-labelledby="executive-board-title">
      <div className="mx-auto w-[95%] px-2 sm:px-4 lg:px-6">
        <header className="mx-auto w-full max-w-3xl text-center">
          <SectionEyebrow className="justify-center">{board.eyebrow}</SectionEyebrow>
          <h2
            id="executive-board-title"
            className="font-display text-[clamp(1.85rem,4.5vw,2.75rem)] leading-[1.05] text-gi-deep dark:text-gi"
          >
            {board.title}
          </h2>
          <p className="prose-lead mt-4">{board.intro}</p>
        </header>

        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {members.map((member) => {
            const phone =
              "whatsapp" in member && typeof member.whatsapp === "string" && member.whatsapp
                ? member.whatsapp
                : board.defaultWhatsApp;
            const waLink = whatsAppUrl(
              phone,
              board.whatsappMessage.replace("{name}", member.name.split(" ").slice(-1)[0] ?? member.name),
            );

            return (
              <li key={member.name} className="card-panel flex flex-col overflow-hidden rounded-lg border border-ink/10 p-0 dark:border-white/10">
                <div className="relative aspect-[4/3] bg-kraft">
                  {member.image ? (
                    <Image
                      src={member.image}
                      alt=""
                      width={480}
                      height={384}
                      className="h-full w-full object-cover object-top"
                      sizes="(max-width: 640px) 100vw, 33vw"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center font-display text-4xl text-gi/70">
                      {initials(member.name)}
                    </div>
                  )}
                </div>
                <div className="flex flex-1 flex-col p-5 md:p-6">
                  <p className="text-[0.65rem] font-bold uppercase tracking-[0.14em] text-gi-deep dark:text-gi">
                    {member.role}
                  </p>
                  <h3 className="font-display mt-2 text-lg leading-snug text-ink md:text-xl">{member.name}</h3>
                  <p className="prose-lead mt-3 flex-1 text-sm">{member.bio}</p>
                  {"eventDate" in member && member.eventDate ? (
                    <p className="admin-muted mt-3 text-xs">Date : {formatCalendarDate(member.eventDate)}</p>
                  ) : null}
                  <a
                    href={waLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center justify-center gap-2 rounded-md border border-gi/30 bg-gi/8 px-4 py-2.5 text-sm font-semibold text-gi-deep transition-colors hover:bg-gi/15 dark:text-gi focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gi"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    {board.whatsappCta}
                  </a>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
