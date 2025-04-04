import { NextResponse } from "next/server";

export async function POST() {
  const response = NextResponse.json({ message: "Logout realizado" }, { status: 200 });


  const isProduction = process.env.IS_PRODUCTION === 'true';
  
  response.cookies.set("token", "", {
    httpOnly: true,
    secure: isProduction,
    sameSite: "strict",
    path: "/",
    maxAge: 0, 
  });

  return response;
}

// Definir que esta rota é compatível com Edge Runtime
export const config = {
  runtime: 'nodejs',
};