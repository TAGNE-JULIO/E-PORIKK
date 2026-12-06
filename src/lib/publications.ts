import { randomUUID } from "node:crypto";
import { queryDatabase } from "@/lib/database";

export const publicationSections = ["board", "projects", "goodies", "achievements"] as const;
export type PublicationSection = (typeof publicationSections)[number];
export type PublicationStatus = "draft" | "published";

export type PublicationInput = {
  section: PublicationSection;
  title: string;
  summary: string;
  body: string;
  imageUrl: string;
  role: string;
  tags: string[];
  price: number | null;
  eventDate: string;
  status: PublicationStatus;
};

export type Publication = PublicationInput & {
  id: string;
  createdAt: string;
  updatedAt: string;
  publishedAt: string | null;
};

type PublicationRow = {
  id: string;
  section: PublicationSection;
  title: string;
  summary: string;
  body: string;
  image_url: string | null;
  role: string | null;
  tags: string[];
  price: string | null;
  event_date: string | null;
  status: PublicationStatus;
  created_at: Date;
  updated_at: Date;
  published_at: Date | null;
};

function toPublication(row: PublicationRow): Publication {
  return {
    id: row.id,
    section: row.section,
    title: row.title,
    summary: row.summary,
    body: row.body,
    imageUrl: row.image_url ?? "",
    role: row.role ?? "",
    tags: row.tags ?? [],
    price: row.price === null ? null : Number(row.price),
    eventDate: row.event_date ?? "",
    status: row.status,
    createdAt: row.created_at.toISOString(),
    updatedAt: row.updated_at.toISOString(),
    publishedAt: row.published_at?.toISOString() ?? null,
  };
}

export function validatePublication(value: unknown): PublicationInput | null {
  if (!value || typeof value !== "object") return null;
  const data = value as Record<string, unknown>;
  const section = data.section;
  const title = typeof data.title === "string" ? data.title.trim() : "";
  const summary = typeof data.summary === "string" ? data.summary.trim() : "";
  const body = typeof data.body === "string" ? data.body.trim() : "";
  const role = typeof data.role === "string" ? data.role.trim() : "";
  const imageUrl = typeof data.imageUrl === "string" ? data.imageUrl.trim() : "";
  const status = data.status;
  const eventDate = typeof data.eventDate === "string" ? data.eventDate : "";
  const tags = Array.isArray(data.tags) ? data.tags : [];
  const price =
    section !== "goodies" || data.price === null || data.price === "" || data.price === undefined
      ? null
      : Number(data.price);
  const parsedEventDate = new Date(`${eventDate}T00:00:00.000Z`);

  if (!publicationSections.includes(section as PublicationSection)) return null;
  if (title.length < 2 || title.length > 140 || summary.length < 2 || summary.length > 320) return null;
  if (
    !/^\d{4}-\d{2}-\d{2}$/.test(eventDate) ||
    Number.isNaN(parsedEventDate.getTime()) ||
    parsedEventDate.toISOString().slice(0, 10) !== eventDate
  ) {
    return null;
  }
  if (body.length > 12000 || role.length > 100) return null;
  if (status !== "draft" && status !== "published") return null;
  if (section === "board" && role.length < 2) return null;
  if (price !== null && (!Number.isFinite(price) || price < 0)) return null;
  if (tags.length > 8 || tags.some((tag) => typeof tag !== "string" || tag.trim().length > 32)) return null;

  if (imageUrl) {
    if (imageUrl.startsWith("/")) {
      if (imageUrl.startsWith("//") || !imageUrl.startsWith("/portraits/")) return null;
    } else {
      try {
        if (new URL(imageUrl).protocol !== "https:") return null;
      } catch {
        return null;
      }
    }
  }

  return {
    section: section as PublicationSection,
    title,
    summary,
    body,
    imageUrl,
    role,
    tags: tags.map((tag) => (tag as string).trim()).filter(Boolean),
    price,
    eventDate,
    status,
  };
}

export async function listPublications(options: {
  section?: PublicationSection;
  publishedOnly?: boolean;
}) {
  const filters: string[] = [];
  const values: string[] = [];

  if (options.section) {
    values.push(options.section);
    filters.push(`section = $${values.length}`);
  }
  if (options.publishedOnly) filters.push("status = 'published'");

  const where = filters.length ? `WHERE ${filters.join(" AND ")}` : "";
  const result = await queryDatabase<PublicationRow>(
    `SELECT * FROM site_publications ${where} ORDER BY COALESCE(event_date, published_at::date, updated_at::date) DESC, created_at DESC`,
    values,
  );
  return result.rows.map(toPublication);
}

export async function createPublication(input: PublicationInput) {
  const id = randomUUID();
  const result = await queryDatabase<PublicationRow>(
    `INSERT INTO site_publications
      (id, section, title, summary, body, image_url, role, tags, price, event_date, status, published_at)
     VALUES ($1, $2, $3, $4, $5, NULLIF($6, ''), NULLIF($7, ''), $8, $9, $10, $11, CASE WHEN $11 = 'published' THEN now() END)
     RETURNING *`,
    [id, input.section, input.title, input.summary, input.body, input.imageUrl, input.role, input.tags, input.price, input.eventDate, input.status],
  );
  return toPublication(result.rows[0]!);
}

export async function updatePublication(id: string, input: PublicationInput) {
  const result = await queryDatabase<PublicationRow>(
    `UPDATE site_publications
     SET section = $2, title = $3, summary = $4, body = $5, event_date = $6,
       image_url = NULLIF($7, ''), role = NULLIF($8, ''), tags = $9, price = $10,
       status = $11, updated_at = now(),
       published_at = CASE WHEN $11 = 'published' THEN COALESCE(published_at, now()) ELSE NULL END
     WHERE id = $1
     RETURNING *`,
    [id, input.section, input.title, input.summary, input.body, input.eventDate, input.imageUrl, input.role, input.tags, input.price, input.status],
  );
  return result.rows[0] ? toPublication(result.rows[0]) : null;
}

export async function deletePublication(id: string) {
  const result = await queryDatabase("DELETE FROM site_publications WHERE id = $1", [id]);
  return (result.rowCount ?? 0) > 0;
}