
import { getFirestore, collection, query, where, getDocs } from "firebase/firestore";

export async function generateMemberNIM(NUC: string): Promise<string> {
  const db = getFirestore();

  // 🔍 Buscar todos os membros da congregação com esse NUC
  const membersRef = collection(db, "members");
  const q = query(membersRef, where("NUC", "==", NUC));
  const snapshot = await getDocs(q);

  const count = snapshot.size; // número de membros já existentes
  const nextId = count + 1;

  // 📦 Formatar número com 6 dígitos
  const paddedId = String(nextId).padStart(6, "0");

  // 🧩 Concatenar com NUC
  const NIM = `${NUC}.${paddedId}`;
  return NIM;
}
