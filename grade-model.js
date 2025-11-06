import { db } from './firebase_config.js';
import { 
  collection, 
  addDoc, 
  getDocs, 
  doc, 
  updateDoc, 
  deleteDoc
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const COLLECTION_NAME = "mahasiswa";

function calculateGrade(nilai) {
  if (nilai >= 85) return "A";
  if (nilai >= 70) return "B";
  if (nilai >= 60) return "C";
  if (nilai >= 50) return "D";
  return "E";
}

export async function addMahasiswa(data) {
  try {
    const docRef = await addDoc(collection(db, COLLECTION_NAME), {
      nim: data.nim,
      nama: data.nama,
      mataKuliah: data.mataKuliah,
      nilai: parseFloat(data.nilai),
      grade: calculateGrade(parseFloat(data.nilai)),
      createdAt: new Date()
    });
    console.log("Document written with ID: ", docRef.id);
    return { success: true, id: docRef.id };
  } catch (error) {
    console.error("Error adding document: ", error);
    return { success: false, error: error.message };
  }
}

export async function getAllMahasiswa() {
  try {
    const querySnapshot = await getDocs(collection(db, COLLECTION_NAME));
    const mahasiswaList = [];
    
    querySnapshot.forEach((doc) => {
      mahasiswaList.push({
        id: doc.id,
        ...doc.data()
      });
    });
    
    console.log("Loaded data:", mahasiswaList);
    return { success: true, data: mahasiswaList };
  } catch (error) {
    console.error("Error getting documents: ", error);
    return { success: false, error: error.message };
  }
}

export async function updateMahasiswa(id, data) {
  try {
    const docRef = doc(db, COLLECTION_NAME, id);
    await updateDoc(docRef, {
      nim: data.nim,
      nama: data.nama,
      mataKuliah: data.mataKuliah,
      nilai: parseFloat(data.nilai),
      grade: calculateGrade(parseFloat(data.nilai)),
      updatedAt: new Date()
    });
    console.log("Document updated with ID: ", id);
    return { success: true };
  } catch (error) {
    console.error("Error updating document: ", error);
    return { success: false, error: error.message };
  }
}

export async function deleteMahasiswa(id) {
  try {
    await deleteDoc(doc(db, COLLECTION_NAME, id));
    console.log("Document deleted with ID: ", id);
    return { success: true };
  } catch (error) {
    console.error("Error deleting document: ", error);
    return { success: false, error: error.message };
  }
}