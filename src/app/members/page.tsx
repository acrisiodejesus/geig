"use client";
import { useEffect, useState } from "react";
import { auth } from "@/lib/firebase";
export default function MembersPage() {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMembers = async () => {
      try {
        const user = auth.currentUser;

        if (!user) {
          throw new Error("Usuário não autenticado");
        }

        const token = await user.getIdToken(); // 🔥 Obtém o token do usuário autenticado

        const response = await fetch("/api/members", {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`, // 🔥 Envia o token na requisição
          },
        });

        if (!response.ok) {
          throw new Error("Erro ao buscar membros");
        }

        const data = await response.json();
        setMembers(data);
      } catch (error) {
        console.error("❌ Erro ao buscar membros:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchMembers();
  }, []);

  return (
    <div>
      <h1>Membros</h1>
      {loading ? (
        <p>Carregando...</p>
      ) : (
        members.map((m) => <p key={m.id}>{m.nome}</p>)
      )}
    </div>
  );
}
