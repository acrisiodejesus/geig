import { getFirestore, doc, runTransaction } from "firebase/firestore";

export async function generateCongregationNumber(paisCodigo: string, provinciaCodigo: string): Promise<string> {
  const db = getFirestore();
  const counterRef = doc(db, "counters", `${paisCodigo}_${provinciaCodigo}`);

  const newNumber = await runTransaction(db, async (transaction) => {
    const counterDoc = await transaction.get(counterRef);

    let current = 0;

    if (!counterDoc.exists()) {
      transaction.set(counterRef, { ultimoNumero: 1 });
      current = 1;
    } else {
      current = counterDoc.data().ultimoNumero + 1;
      transaction.update(counterRef, { ultimoNumero: current });
    }

    return current;
  });

  const ccccc = String(newNumber).padStart(5, "0");
  return `${paisCodigo}.${provinciaCodigo}.${ccccc}`;
}
