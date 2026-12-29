import { consultarLugar } from "@/datos/lugares-secretos";

export async function GET(_: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const resultado = consultarLugar(id, Date.now());
  const headers = { "Cache-Control": "no-store" };
  if (!resultado) return Response.json({ error: "Este evento no tiene lugar secreto." }, { status: 404, headers });
  return Response.json(resultado, { headers });
}
