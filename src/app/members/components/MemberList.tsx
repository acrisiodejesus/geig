"use client";
import { useEffect, useState } from "react";

type Member = {
  id: string;
  name: string;
  birthDate: string;
  congregationId: string;
};

export default function MemberList() {
  const [members, setMembers] = useState<Member[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchMembers() {
      try {
        const res = await fetch("/api/members");

        if (res.status === 401) {
          setError("Você precisa estar autenticado para acessar esta página.");
          return;
        }

        if (res.status === 403) {
          setError("Acesso negado. Faça login novamente.");
          return;
        }

        if (!res.ok) throw new Error("Erro ao carregar membros");

        const data = await res.json();
        setMembers(data);
      } catch (error) {
        setError("Erro ao buscar membros.");
      } finally {
        setLoading(false);
      }
    }

    fetchMembers();
  }, []);

  if (loading) return <p>Carregando membros...</p>;
  if (error) return <p className="text-red-500">{error}</p>;

  return (
    <div className="p-4 bg-white rounded-lg shadow-md">
      <h2 className="text-lg font-semibold mb-4">Lista de Membros</h2>
      <table className="w-full border-collapse border border-gray-300">
        <thead>
          <tr className="bg-gray-100">
            <th className="border p-2">Nome</th>
            <th className="border p-2">Data de Nascimento</th>
            <th className="border p-2">Congregação</th>
          </tr>
        </thead>
        <tbody>
          {members.map((member) => (
            <tr key={member.id} className="border-t">
              <td className="border p-2">{member.name}</td>
              <td className="border p-2">
                {new Date(member.birthDate).toLocaleDateString()}
              </td>
              <td className="border p-2">{member.congregationId}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
