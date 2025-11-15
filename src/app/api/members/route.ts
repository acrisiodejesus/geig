import { NextRequest, NextResponse } from "next/server";
import { getMembers, createMember } from "@/services/memberService";

export async function GET(req: NextRequest) {
  try {
    // Obtém o token do cookie
    const token = req.cookies.get("token")?.value;
    if (!token) {
      return NextResponse.json({ error: "Não autorizado" }, { status: 401 });
    }

    // Obtém a lista de membros usando o serviço
    const members = await getMembers(token);

    return NextResponse.json(members);
  } catch (error) {
    return NextResponse.json({ error: (error as Error).message }, { status: 500 });
  }
}