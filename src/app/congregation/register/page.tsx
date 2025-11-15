"use client";

import { useState, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { useRouter } from "next/navigation";
import { countries } from "@/data/countries";
import { states } from "@/data/states";

export default function NewCongregationPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [form, setForm] = useState({
    name: "",
    countryCode: "",
    stateCode: "",
    city: "",
    district: "",
    administrativePost: "",
    locality: "",
    foundationDate: "",
    photo: "",
    planter: {
      name: "",
      position: "",
      phone: "",
      email: "",
      photo: "",
    },
    leaderNIM: "",
  });

  const [availableStates, setAvailableStates] = useState<
    { code: string; name: string }[]
  >([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const foundStates = states[form.countryCode] || [];
    setAvailableStates(foundStates);
  }, [form.countryCode]);

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    const { name, value } = e.target;
    if (name.startsWith("planter.")) {
      const key = name.split(".")[1];
      setForm((prev) => ({
        ...prev,
        planter: {
          ...prev.planter,
          [key]: value,
        },
      }));
    } else {
      setForm((prev) => ({ ...prev, [name]: value }));
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name || !form.countryCode || !form.stateCode) {
      toast({ title: "Preencha todos os campos obrigatórios." });
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/congregations", {
        method: "POST",
        body: JSON.stringify(form),
        headers: { "Content-Type": "application/json" },
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Erro ao registrar");

      toast({ title: "Congregação registrada com sucesso 🎉" });
      router.push("/congregations");
    } catch (err: any) {
      toast({
        title: "Erro",
        description: err.message,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h2 className="text-2xl font-semibold mb-4">
        Registrar Nova Congregação
      </h2>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <Label>Nome da Congregação</Label>
          <Input name="name" value={form.name} onChange={handleChange} />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label>País</Label>
            <select
              name="countryCode"
              value={form.countryCode}
              onChange={handleChange}
              className="w-full border rounded px-3 py-2"
            >
              <option value="">Selecione</option>
              {countries.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <Label>Estado / Província</Label>
            <select
              name="stateCode"
              value={form.stateCode}
              onChange={handleChange}
              className="w-full border rounded px-3 py-2"
            >
              <option value="">Selecione</option>
              {availableStates.map((s) => (
                <option key={s.code} value={s.code}>
                  {s.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label>Cidade / Distrito</Label>
            <Input name="city" value={form.city} onChange={handleChange} />
          </div>
          <div>
            <Label>Posto Administrativo</Label>
            <Input
              name="administrativePost"
              value={form.administrativePost}
              onChange={handleChange}
            />
          </div>
        </div>

        <div>
          <Label>Localidade</Label>
          <Input
            name="locality"
            value={form.locality}
            onChange={handleChange}
          />
        </div>

        <div>
          <Label>Data de Fundação</Label>
          <Input
            type="date"
            name="foundationDate"
            value={form.foundationDate}
            onChange={handleChange}
          />
        </div>

        <div className="pt-4 border-t">
          <h3 className="text-lg font-medium mb-2">Implantador</h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>Nome</Label>
              <Input
                name="planter.name"
                value={form.planter.name}
                onChange={handleChange}
              />
            </div>
            <div>
              <Label>Cargo</Label>
              <Input
                name="planter.position"
                value={form.planter.position}
                onChange={handleChange}
              />
            </div>
            <div>
              <Label>Telemóvel</Label>
              <Input
                name="planter.phone"
                value={form.planter.phone}
                onChange={handleChange}
              />
            </div>
            <div>
              <Label>Email</Label>
              <Input
                name="planter.email"
                value={form.planter.email}
                onChange={handleChange}
              />
            </div>
          </div>
        </div>

        <div>
          <Label>NIM do Líder Atual</Label>
          <Input
            name="leaderNIM"
            value={form.leaderNIM}
            onChange={handleChange}
          />
        </div>

        <Button type="submit" disabled={loading}>
          {loading ? "Salvando..." : "Registrar Congregação"}
        </Button>
      </form>
    </div>
  );
}
