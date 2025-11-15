import { db } from "@/lib/firebase";
import { collection, addDoc, getDocs } from "firebase/firestore";
import { Congregation } from "@/types/congregation";

const COLLECTION_NAME = "congregations";

export async function createCongregation(data: Congregation) {
  try {
    const docRef = await addDoc(collection(db, COLLECTION_NAME), data);
    return { id: docRef.id, ...data };
  } catch (error) {
    console.error("❌ Erro ao criar congregação:", error);
    throw new Error("Erro ao criar congregação");
  }
}

export async function listCongregations(): Promise<Congregation[]> {
  try {
    const snapshot = await getDocs(collection(db, COLLECTION_NAME));
    const congregations: Congregation[] = [];

    snapshot.forEach(doc => {
      congregations.push({ id: doc.id, ...(doc.data() as Congregation) });
    });

    return congregations;
  } catch (error) {
    console.error("❌ Erro ao listar congregações:", error);
    throw new Error("Erro ao buscar congregações");
  }
}
