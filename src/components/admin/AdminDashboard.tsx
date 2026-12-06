"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { formatCalendarDate } from "@/lib/date-format";
import type { Publication, PublicationInput, PublicationSection, PublicationStatus } from "@/lib/publications";

const sections: { id: PublicationSection; label: string }[] = [
  { id: "board", label: "Bureau" },
  { id: "projects", label: "Projets phares" },
  { id: "goodies", label: "Goodies" },
  { id: "achievements", label: "Réalisations" },
];

function localDateValue() {
  const now = new Date();
  return new Date(now.getTime() - now.getTimezoneOffset() * 60_000).toISOString().slice(0, 10);
}

const blankPublication = (section: PublicationSection): PublicationInput => ({
  section,
  eventDate: localDateValue(),
  title: "",
  summary: "",
  body: "",
  imageUrl: "",
  role: "",
  tags: [],
  price: null,
  status: "draft",
});

function formatDate(value: string) {
  return new Intl.DateTimeFormat("fr-FR", { dateStyle: "medium" }).format(new Date(value));
}

export function AdminDashboard() {
  const router = useRouter();
  const [activeSection, setActiveSection] = useState<PublicationSection>("projects");
  const [publications, setPublications] = useState<Publication[]>([]);
  const [form, setForm] = useState<PublicationInput>(blankPublication("projects"));
  const [tagsText, setTagsText] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editorOpen, setEditorOpen] = useState(false);
  const [statusFilter, setStatusFilter] = useState<"all" | PublicationStatus>("all");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function loadPublications() {
    setError("");
    try {
      const response = await fetch("/api/admin/publications", { cache: "no-store" });
      if (response.status === 401) {
        router.replace("/connexion?next=%2Fadmin");
        return;
      }
      const result = (await response.json()) as Publication[] | { message?: string };
      if (!response.ok) throw new Error("message" in result ? result.message : "Chargement impossible.");
      setPublications(result as Publication[]);
    } catch (loadError) {
      setError(loadError instanceof Error ? loadError.message : "Chargement impossible.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    let active = true;

    async function loadInitialPublications() {
      try {
        const response = await fetch("/api/admin/publications", { cache: "no-store" });
        if (response.status === 401) {
          router.replace("/connexion?next=%2Fadmin");
          return;
        }
        const result = (await response.json()) as Publication[] | { message?: string };
        if (!response.ok) throw new Error("message" in result ? result.message : "Chargement impossible.");
        if (active) setPublications(result as Publication[]);
      } catch (loadError) {
        if (active) setError(loadError instanceof Error ? loadError.message : "Chargement impossible.");
      } finally {
        if (active) setLoading(false);
      }
    }

    void loadInitialPublications();
    return () => {
      active = false;
    };
  }, [router]);

  const visiblePublications = publications.filter(
    (publication) =>
      publication.section === activeSection &&
      (statusFilter === "all" || publication.status === statusFilter),
  );

  function startNewPublication() {
    setEditingId(null);
    setForm(blankPublication(activeSection));
    setTagsText("");
    setMessage("");
    setEditorOpen(true);
  }

  function editPublication(publication: Publication) {
    setEditingId(publication.id);
    setActiveSection(publication.section);
    setForm({
      section: publication.section,
      eventDate: publication.eventDate,
      title: publication.title,
      summary: publication.summary,
      body: publication.body,
      imageUrl: publication.imageUrl,
      role: publication.role,
      tags: publication.tags,
      price: publication.price,
      status: publication.status,
    });
    setTagsText(publication.tags.join(", "));
    setMessage("");
    setEditorOpen(true);
  }

  function updateField<Field extends keyof PublicationInput>(field: Field, value: PublicationInput[Field]) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  async function savePublication(status: PublicationStatus) {
    setMessage("");
    setError("");
    if (!form.eventDate || !form.title.trim() || !form.summary.trim() || (form.section === "board" && !form.role.trim())) {
      setError("Renseigne la date, le titre, le résumé et le rôle si nécessaire.");
      return;
    }

    setSaving(true);
    const payload = {
      ...form,
      tags: tagsText.split(",").map((tag) => tag.trim()).filter(Boolean),
      status,
    };

    try {
      const response = await fetch(editingId ? `/api/admin/publications/${editingId}` : "/api/admin/publications", {
        method: editingId ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = (await response.json()) as Publication | { message?: string };
      if (!response.ok) throw new Error("message" in result ? result.message : "Enregistrement impossible.");
      setMessage(status === "published" ? "Publication mise en ligne." : "Brouillon enregistré.");
      setEditorOpen(false);
      await loadPublications();
    } catch (saveError) {
      setError(saveError instanceof Error ? saveError.message : "Enregistrement impossible.");
    } finally {
      setSaving(false);
    }
  }

  async function removePublication(publication: Publication) {
    if (!window.confirm(`Supprimer « ${publication.title} » ?`)) return;
    setError("");
    try {
      const response = await fetch(`/api/admin/publications/${publication.id}`, { method: "DELETE" });
      if (!response.ok) throw new Error("Suppression impossible.");
      setPublications((current) => current.filter((item) => item.id !== publication.id));
      setMessage("Publication supprimée.");
    } catch (deleteError) {
      setError(deleteError instanceof Error ? deleteError.message : "Suppression impossible.");
    }
  }

  async function signOut() {
    await fetch("/api/admin/session", { method: "DELETE" });
    router.replace("/connexion");
  }

  const sectionCounts = (section: PublicationSection) => publications.filter((item) => item.section === section).length;
  const publishedCount = publications.filter((item) => item.status === "published").length;
  const draftCount = publications.filter((item) => item.status === "draft").length;

  return (
    <>
      <header className="admin-topbar">
        <Link href="/" className="admin-brand" aria-label="Retour au site E-PORIKK">
          <span className="text-[var(--admin-accent)]">E-PORIKK</span>
          <span>Administration</span>
        </Link>
        <div className="flex items-center gap-4">
          <Link className="admin-muted text-sm underline-offset-4 hover:underline" href="/" target="_blank">
            Voir le site
          </Link>
          <button className="admin-secondary-button min-h-9 px-3 text-sm" type="button" onClick={signOut}>
            Déconnexion
          </button>
        </div>
      </header>

      <div className="admin-layout">
        <aside className="admin-sidebar">
          <p className="admin-muted mb-2 px-3 text-xs font-bold tracking-[0.14em] uppercase">Rubriques</p>
          <nav aria-label="Rubriques de publication">
            {sections.map((section) => (
              <button
                key={section.id}
                className="admin-section-button"
                type="button"
                aria-current={activeSection === section.id ? "page" : undefined}
                onClick={() => {
                  setActiveSection(section.id);
                  setStatusFilter("all");
                  setEditorOpen(false);
                  setEditingId(null);
                  setMessage("");
                  setError("");
                }}
              >
                <span>{section.label}</span>
                <span className="text-xs">{sectionCounts(section.id)}</span>
              </button>
            ))}
          </nav>
        </aside>

        <main className="admin-main">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="admin-muted text-sm">Espace de publication</p>
              <h1 className="mt-1 text-3xl font-bold">{sections.find((section) => section.id === activeSection)?.label}</h1>
            </div>
            <button className="admin-primary-button" type="button" onClick={startNewPublication}>
              Nouvelle publication
            </button>
          </div>

          <div className="mt-7 grid grid-cols-2 gap-px border border-[var(--admin-line)] bg-[var(--admin-line)] sm:max-w-md">
            <div className="bg-white px-4 py-3">
              <p className="admin-muted text-xs">Publiées</p>
              <p className="mt-1 text-xl font-bold">{publishedCount}</p>
            </div>
            <div className="bg-white px-4 py-3">
              <p className="admin-muted text-xs">Brouillons</p>
              <p className="mt-1 text-xl font-bold">{draftCount}</p>
            </div>
          </div>

          {message ? <p className="mt-5 border border-green-300 bg-green-50 px-4 py-3 text-sm text-green-900" role="status">{message}</p> : null}
          {error ? <p className="mt-5 border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-900" role="alert">{error}</p> : null}

          {editorOpen ? (
            <section className="admin-panel mt-7 p-5 sm:p-7" aria-labelledby="publication-editor-title">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="admin-muted text-sm">{editingId ? "Modification" : "Nouvelle fiche"}</p>
                  <h2 id="publication-editor-title" className="mt-1 text-xl font-bold">Contenu de la publication</h2>
                </div>
                <button className="admin-secondary-button min-h-9 px-3 text-sm" type="button" onClick={() => setEditorOpen(false)}>
                  Fermer
                </button>
              </div>

              <form
                className="mt-6 grid gap-5 lg:grid-cols-2"
                onSubmit={(event) => {
                  event.preventDefault();
                  void savePublication("published");
                }}
              >
                <div>
                  <label className="admin-label" htmlFor="publication-date">Date exacte</label>
                  <input id="publication-date" className="admin-control" type="date" required value={form.eventDate} onChange={(event) => updateField("eventDate", event.target.value)} />
                </div>

                <div className="lg:col-span-2">
                  <label className="admin-label" htmlFor="publication-title">Titre</label>
                  <input id="publication-title" className="admin-control" maxLength={140} required value={form.title} onChange={(event) => updateField("title", event.target.value)} />
                </div>

                {activeSection === "board" ? (
                  <div>
                    <label className="admin-label" htmlFor="publication-role">Rôle dans le bureau</label>
                    <input id="publication-role" className="admin-control" maxLength={100} required value={form.role} onChange={(event) => updateField("role", event.target.value)} />
                  </div>
                ) : null}

                {activeSection === "goodies" ? (
                  <div>
                    <label className="admin-label" htmlFor="publication-price">Prix (FCFA)</label>
                    <input id="publication-price" className="admin-control" type="number" min="0" step="1" value={form.price ?? ""} onChange={(event) => updateField("price", event.target.value === "" ? null : Number(event.target.value))} />
                  </div>
                ) : null}

                <div className="lg:col-span-2">
                  <label className="admin-label" htmlFor="publication-summary">Résumé</label>
                  <textarea id="publication-summary" className="admin-control min-h-24" maxLength={320} required value={form.summary} onChange={(event) => updateField("summary", event.target.value)} />
                </div>

                <div className="lg:col-span-2">
                  <label className="admin-label" htmlFor="publication-body">Description détaillée</label>
                  <textarea id="publication-body" className="admin-control min-h-40" maxLength={12000} value={form.body} onChange={(event) => updateField("body", event.target.value)} />
                </div>

                <div className="lg:col-span-2">
                  <label className="admin-label" htmlFor="publication-image">Adresse de l’image (HTTPS)</label>
                  <input id="publication-image" className="admin-control" type="url" placeholder="https://…" value={form.imageUrl} onChange={(event) => updateField("imageUrl", event.target.value)} />
                  {form.imageUrl.startsWith("https://") ? (
                    <div className="relative mt-3 aspect-[16/7] max-w-xl overflow-hidden bg-[var(--admin-bg)]">
                      <Image src={form.imageUrl} alt="Aperçu de la publication" fill unoptimized className="object-cover" />
                    </div>
                  ) : null}
                </div>

                {activeSection === "projects" ? (
                  <div className="lg:col-span-2">
                    <label className="admin-label" htmlFor="publication-tags">Étiquettes (séparées par des virgules)</label>
                    <input id="publication-tags" className="admin-control" maxLength={260} value={tagsText} onChange={(event) => setTagsText(event.target.value)} />
                  </div>
                ) : null}

                <div className="flex flex-wrap gap-3 lg:col-span-2">
                  <button className="admin-secondary-button" type="button" disabled={saving} onClick={() => void savePublication("draft")}>
                    {saving ? "Enregistrement…" : "Enregistrer le brouillon"}
                  </button>
                  <button className="admin-primary-button" type="submit" disabled={saving}>
                    {saving ? "Publication…" : "Publier sur le site"}
                  </button>
                </div>
              </form>
            </section>
          ) : null}

          <section className="mt-8" aria-labelledby="publication-list-title">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--admin-line)] pb-3">
              <h2 id="publication-list-title" className="text-lg font-bold">Publications</h2>
              <div className="flex gap-1" aria-label="Filtrer par statut">
                {(["all", "published", "draft"] as const).map((filter) => (
                  <button
                    key={filter}
                    type="button"
                    aria-pressed={statusFilter === filter}
                    className={`border px-3 py-1.5 text-sm ${statusFilter === filter ? "border-[var(--admin-accent)] bg-white font-semibold text-[var(--admin-accent)]" : "border-transparent text-[var(--admin-muted)] hover:bg-white"}`}
                    onClick={() => setStatusFilter(filter)}
                  >
                    {filter === "all" ? "Tout" : filter === "published" ? "Publiées" : "Brouillons"}
                  </button>
                ))}
              </div>
            </div>

            {loading ? <p className="admin-muted py-8 text-sm">Chargement des publications…</p> : null}
            {!loading && !error && visiblePublications.length === 0 ? (
              <p className="admin-muted py-8 text-sm">Aucune publication dans cette rubrique.</p>
            ) : null}
            <ul className="divide-y divide-[var(--admin-line)]">
              {visiblePublications.map((publication) => (
                <li key={publication.id} className="flex flex-wrap items-center justify-between gap-4 py-4">
                  <div className="flex min-w-0 items-center gap-4">
                    {publication.imageUrl ? (
                      <div className="relative h-14 w-20 shrink-0 overflow-hidden bg-white">
                        <Image src={publication.imageUrl} alt="" fill unoptimized className="object-cover" />
                      </div>
                    ) : null}
                    <div className="min-w-0">
                      <h3 className="truncate font-semibold">{publication.title}</h3>
                      <p className="admin-muted mt-1 line-clamp-2 text-sm">{publication.summary}</p>
                      <p className="admin-muted mt-1 text-xs">{formatCalendarDate(publication.eventDate)} · Modifiée le {formatDate(publication.updatedAt)}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={`admin-status ${publication.status === "published" ? "admin-status--published" : "admin-status--draft"}`}>
                      {publication.status === "published" ? "Publiée" : "Brouillon"}
                    </span>
                    <button className="admin-secondary-button min-h-9 px-3 text-sm" type="button" onClick={() => editPublication(publication)}>
                      Modifier
                    </button>
                    <button className="min-h-9 px-2 text-sm text-red-700 underline-offset-4 hover:underline" type="button" onClick={() => void removePublication(publication)}>
                      Supprimer
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        </main>
      </div>
    </>
  );
}