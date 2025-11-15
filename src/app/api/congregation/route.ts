import { NextRequest, NextResponse } from "next/server";
import { createCongregation, listCongregations } from "@/services/congregationService";
import { authMiddleware } from "@/middleware/auth";
import { validateCongregationData, sanitizeObject } from "@/lib/validation";

export async function POST(req: NextRequest) {
  try {
    // Verificar autenticação e permissões
    const authResponse = await authMiddleware(req, 'congregations', 'write');
    if (authResponse.status !== 200) {
      return authResponse;
    }

    // Validar e sanitizar dados
    const body = await req.json();
    const sanitizedData = sanitizeObject(body);
    validateCongregationData(sanitizedData);

    // Criar congregação
    const newCongregation = await createCongregation(sanitizedData);
    return NextResponse.json(newCongregation, { status: 201 });
  } catch (error: any) {
    console.error("❌ Erro ao criar congregação:", error.message);
    return NextResponse.json(
      { error: "Erro ao criar congregação" },
      { status: 500 }
    );
  }
}

export async function GET(req: NextRequest) {
  try {
    // Verificar autenticação e permissões
    const authResponse = await authMiddleware(req, 'congregations', 'read');
    if (authResponse.status !== 200) {
      return authResponse;
    }

    const congregations = await listCongregations();
    return NextResponse.json(congregations);
  } catch (error: any) {
    console.error("❌ Erro ao listar congregações:", error.message);
    return NextResponse.json(
      { error: "Erro ao buscar congregações" },
      { status: 500 }
    );
  }
}
