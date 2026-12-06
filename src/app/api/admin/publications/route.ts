import { isAdminAuthenticated } from "@/lib/admin-auth";
import { createPublication, listPublications, validatePublication } from "@/lib/publications";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return Response.json({ message: "Authentification requise." }, { status: 401 });
  }

  try {
    return Response.json(await listPublications({}));
  } catch {
    return Response.json({ message: "La base de données est indisponible." }, { status: 503 });
  }
}

export async function POST(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return Response.json({ message: "Authentification requise." }, { status: 401 });
  }

  try {
    const input = validatePublication(await request.json());
    if (!input) return Response.json({ message: "Vérifie les champs de la publication." }, { status: 422 });
    return Response.json(await createPublication(input), { status: 201 });
  } catch {
    return Response.json({ message: "La publication n'a pas pu être enregistrée." }, { status: 503 });
  }
}