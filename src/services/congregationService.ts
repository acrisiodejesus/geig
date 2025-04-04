import { db, collection, getDocs, addDoc, doc, getDoc, auth } from "@/lib/firebase"; 
import { Congregation } from "@/types/congregation"; 


export const createCongregation = async (congregationData: Congregation, token: string) => {
  const user = auth.currentUser;

  if (!user) {
    throw new Error("Usuário não autenticado");
  }
  try {
    const docRef = await addDoc(collection(db, "congregations"), {
      ...congregationData, 
    });

    return { id: docRef.id, ...congregationData }; 
  } catch (error) {
    console.error("Erro ao criar congregação:", error);
    throw new Error("Erro ao criar congregação.");
  }
};


export const getCongregations = async (): Promise<Congregation[]> => {
  
  const user = auth.currentUser;

  if (!user) {
    throw new Error("Usuário não autenticado");
  }

  try {
    const querySnapshot = await getDocs(collection(db, "congregations"));
    const congregations: Congregation[] = [];

    querySnapshot.forEach((doc) => {
      congregations.push({
        id: doc.id,
        ...doc.data(),
      } as Congregation);
    });

    return congregations;
  } catch (error) {
    console.error("Erro ao buscar congregações:", error);
    throw new Error("Erro ao buscar congregações.");
  }
};

export const getCongregationById = async (id: string) => {
  try {
    const docRef = doc(db, "congregations", id);
    const docSnap = await getDoc(docRef);

    if (docSnap.exists()) {
      return { id: docSnap.id, ...docSnap.data() } as Congregation;
    } else {
      throw new Error("Congregação não encontrada.");
    }
  } catch (error) {
    console.error("Erro ao buscar congregação:", error);
    throw new Error("Erro ao buscar congregação.");
  }
};
