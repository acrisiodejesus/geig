import { db, storage, collection, getDocs, addDoc, doc, updateDoc, deleteDoc } from '@/lib/firebase';

import { getAuth } from 'firebase/auth';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';

export interface Member {
  id: string;
  nim: string;
  name: string;
  birthDate: string;
  country: string;
  
}
const membersCollection = collection(db, "members");

export async function createMember(member: Member, photoFile?: File): Promise<string> {
    try {
      let photoUrl = '';
      
      // Upload photo if provided
      if (photoFile) {
        const storageRef = ref(storage, `member-photos/${Date.now()}-${photoFile.name}`);
        const uploadResult = await uploadBytes(storageRef, photoFile);
        photoUrl = await getDownloadURL(uploadResult.ref);
      }

      // Add member to Firestore
      const docRef = await addDoc(membersCollection, {
        ...member,
        photoUrl,
        createdAt: new Date().toISOString()
      });

      return docRef.id;
    } catch (error) {
      console.error('Error creating member:', error);
      throw error;
    }
}
export async function getAllMembers() {
    try {
      const querySnapshot = await getDocs(membersCollection);
      const membersList = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      })) as Member[];

      return membersList
    } catch (error) {
      console.error("Error fetching members:", error);
    } 
}
export async function getMembers() {
  try {
    const auth = getAuth();  
    const user = auth.currentUser;

    if (!user) {
      throw new Error("Usuário não autenticado");
    }

    const token = await user.getIdToken(); // 🔥 Obtém o token do usuário autenticado

    const membersCollection = collection(db, "members");
    const membersSnapshot = await getDocs(membersCollection);

    const members = membersSnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
    }));

    console.log("✅ Membros encontrados:", members.length);
    return members;
  } catch (error) {
    console.error("❌ Erro ao buscar membros:", error);
    throw new Error("Erro ao buscar membros");
  }
}
export async function updateMember( id: string, data: Partial<{ name: string; birthDate: string; congregationId: string }>){
  const memberRef = doc(db, "members", id);
  return await updateDoc(memberRef, data);
}
export async function deleteMember(id:string){
  const memberRef = doc(db, "members", id);
  return await deleteDoc(memberRef);
}






