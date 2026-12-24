// Lien avec la base de données. Ces valeurs sont publiques : ce sont les règles Firestore qui protègent les données.
import { initializeApp } from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js';
import { getFirestore, doc, collection, getDoc, getDocs, setDoc, deleteDoc, onSnapshot, runTransaction, updateDoc, query, orderBy, limit } from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js';
export const app = initializeApp({
  apiKey: 'AIzaSyD-lkyrFsxhLbbXULhW3uSD7yuu2sAWIwk',
  authDomain: 'sauces-1388e.firebaseapp.com',
  projectId: 'sauces-1388e',
  messagingSenderId: '517620009619',
  appId: '1:517620009619:web:91aae94e245903da65db66'
});
export const db = getFirestore(app);
export const menuRef = doc(db, 'site', 'menu');
export { doc, collection, getDoc, getDocs, setDoc, deleteDoc, onSnapshot, runTransaction, updateDoc, query, orderBy, limit };
// Une photo de la base est notée « db:identifiant » dans le menu.
const vues = new Map();
export const photo = id => {
  if (!vues.has(id)) vues.set(id, getDoc(doc(db, 'photos', id)).then(s => {
    const d = s.exists() ? s.data().d : '';
    return /^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(d) ? d : '';
  }).catch(() => { vues.delete(id); return ''; }));
  return vues.get(id);
};
