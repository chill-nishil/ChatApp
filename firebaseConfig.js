import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
apiKey: "AIzaSyC_nhBVChKR8jmQDXmMv-ZDQRR66wn27QU",
authDomain: "chatappproject-d2d86.firebaseapp.com",
projectId: "chatappproject-d2d86",
storageBucket: "chatappproject-d2d86.firebasestorage.app",
messagingSenderId: "407494533104",
appId: "1:407494533104:web:3560906cb7a6c80a874735"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db };
