import { isAdminAuthenticated } from "@/lib/admin-auth";
import { deletePublication, updatePublication, validatePublication } from "@/lib/publications";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export async function PATCH(request: Request, context: RouteContext<"/api/admin/publications/[id]">) {
  if (!(await isAdminAuthenticated())) {
    return Response.json({ message: "Authentification requise." }, { status: 401 });
  }

  const { id } = await context.params;
  if (!UUID_PATTERN.test(id)) return Response.json({ message: "Publication introuvable." }, { status: 404 });

  try {
    const input = validatePublication(await request.json());
    if (!input) return Response.json({ message: "Vérifie les champs de la publication." }, { status: 422 });
    const publication = await updatePublication(id, input);
    return publication
      ? Response.json(publication)
      : Response.json({ message: "Publication introuvable." }, { status: 404 });
  } catch {
    return Response.json({ message: "La publication n'a pas pu être modifiée." }, { status: 503 });
  }
}

export async function DELETE(_request: Request, context: RouteContext<"/api/admin/publications/[id]">) {
  if (!(await isAdminAuthenticated())) {
    return Response.json({ message: "Authentification requise." }, { status: 401 });
  }

  const { id } = await context.params;
  if (!UUID_PATTERN.test(id)) return Response.json({ message: "Publication introuvable." }, { status: 404 });

  try {
    const deleted = await deletePublication(id);
    return deleted
      ? new Response(null, { status: 204 })
      : Response.json({ message: "Publication introuvable." }, { status: 404 });
  } catch {
    return Response.json({ message: "La publication n'a pas pu être supprimée." }, { status: 503 });
  }
}