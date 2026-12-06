import { listPublications, publicationSections, type PublicationSection } from "@/lib/publications";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const section = new URL(request.url).searchParams.get("section");
  if (!section || !publicationSections.includes(section as PublicationSection)) {
    return Response.json({ message: "Rubrique invalide." }, { status: 400 });
  }
  if (!process.env.DATABASE_URL) return Response.json([]);

  try {
    return Response.json(await listPublications({ section: section as PublicationSection, publishedOnly: true }));
  } catch {
    return Response.json({ message: "La base de données est indisponible." }, { status: 503 });
  }
}