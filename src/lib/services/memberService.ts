import { db, storage } from '../firebase';
import { collection, addDoc } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';

export interface Member {
  name: string;
  birthday: string;
  country: string;
  placeOfBirth: string;
  maritalStatus: string;
  membershipDate: string;
  membershipStatus: string;
  photoUrl?: string;
}

export const memberService = {
  async createMember(member: Member, photoFile?: File): Promise<string> {
    try {
      let photoUrl = '';
      
      // Upload photo if provided
      if (photoFile) {
        const storageRef = ref(storage, `member-photos/${Date.now()}-${photoFile.name}`);
        const uploadResult = await uploadBytes(storageRef, photoFile);
        photoUrl = await getDownloadURL(uploadResult.ref);
      }

      // Add member to Firestore
      const docRef = await addDoc(collection(db, 'members'), {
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
};