import { createCongregation, getCongregations } from "@/services/congregationService";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const token = req.headers.get("Authorization")?.split(" ")[1]; // Extraindo o token (se estiver no cabeçalho)

    if (!token) {
      return NextResponse.json({ message: "Não autenticado." }, { status: 401 });
    }

    const data = await req.json();
    const congregation = await createCongregation(data, token);

    return NextResponse.json(congregation, { status: 201 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ message: "Erro ao criar congregação." }, { status: 500 });
  }
}


export async function GET() {
  try {
    const congregations = await getCongregations();
    return NextResponse.json(congregations, { status: 200 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ message: "Erro ao buscar congregações." }, { status: 500 });
  }
}