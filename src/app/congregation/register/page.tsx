"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";

export default function RegisterCongregation() {
  const [form, setForm] = useState({
    number: "",
    name: "",
    location: "",
    country: "",
    state: "",
    city: "",
    administrativePost: "",
    locality: "",
    photo: "",
    foundationDate: "",
    implantatorName: "",
    implantatorRole: "",
    implantatorPhone: "",
    implantatorEmail: "",
    implantatorPhoto: "",
    currentLeaderNIM: "",
  });

  const [loading, setLoading] = useState(false);
  const { toast } = useToast();
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch("/api/congregations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!response.ok) {
        throw new Error("Erro ao registrar congregação.");
      }

      toast({
        description: "Congregação registrada com sucesso!",
      });

      setForm({
        number: "",
        name: "",
        location: "",
        country: "",
        state: "",
        city: "",
        administrativePost: "",
        locality: "",
        photo: "",
        foundationDate: "",
        implantatorName: "",
        implantatorRole: "",
        implantatorPhone: "",
        implantatorEmail: "",
        implantatorPhoto: "",
        currentLeaderNIM: "",
      });
    } catch {
      toast({
        description: "Erro ao registrar congregação.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        {/* Campos de entrada */}
        <Input
          name="name"
          value={form.number}
          onChange={handleChange}
          className="border p-2 rounded"
        />
        <Input
          name="name"
          value={form.name}
          onChange={handleChange}
          className="border p-2 rounded"
        />
        {/* Mais campos... */}
        <Button type="submit" disabled={loading}>
          {loading ? "Registrando..." : "Registrar Congregação"}
        </Button>
      </form>
    </div>
  );
}
