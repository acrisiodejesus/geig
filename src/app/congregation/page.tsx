"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { getCongregations } from "@/services/congregationService";
import {
  Card,
  CardHeader,
  CardContent,
  CardFooter,
} from "@/components/ui/card";

import { useToast } from "@/hooks/use-toast";
import { Congregation } from "@/types/congregation";

const CongregationsPage = () => {
  const { toast } = useToast();
  const [congregations, setCongregations] = useState<Congregation[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchCongregations = async () => {
      try {
        const response = await getCongregations();
        setCongregations(response);
      } catch {
        setError("Erro ao carregar as congregações.");
        toast({
          title: "Erro",
          description: "Não foi possível carregar as congregações.",
          variant: "destructive",
        });
      } finally {
        setLoading(false);
      }
    };

    fetchCongregations();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <span>Carregando...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center">
        <p>{error}</p>
      </div>
    );
  }

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-6">Congregações</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {congregations.map((congregation) => (
          <Card key={congregation.id} className="w-full">
            <CardHeader>
              <h3 className="text-xl font-semibold">{congregation.name}</h3>
              <p className="text-sm text-gray-500">{congregation.nuc}</p>
            </CardHeader>
            <CardContent>
              <p>
                <strong>Localização:</strong> {congregation.location}
              </p>
              <p>
                <strong>País:</strong> {congregation.country}
              </p>
              <p>
                <strong>Cidade/Distrito:</strong> {congregation.city}
              </p>
              <p>
                <strong>Data de Fundação:</strong>{" "}
                {congregation.foundationDate.toString()}
              </p>
            </CardContent>
            <CardFooter>
              <Button
                onClick={() =>
                  toast({
                    title: "Congregação",
                    description: `Você clicou em ${congregation.name}`,
                    variant: "destructive",
                  })
                }
              >
                Detalhes
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default CongregationsPage;
