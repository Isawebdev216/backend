import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signInWithPopup, 
  signOut as firebaseSignOut, 
  onAuthStateChanged, 
  User as FirebaseUser 
} from 'firebase/auth';
import { auth, googleProvider } from '@/firebase';

interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: string;
}

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (email: string, password: string) => Promise<void>;
  loginWithGoogle: () => Promise<void>;
  logout: () => void;
}

const mapFirebaseUser = (firebaseUser: FirebaseUser): User => ({
  id: firebaseUser.uid,
  name: firebaseUser.displayName || firebaseUser.email!.split('@')[0],
  email: firebaseUser.email!,
  avatar: firebaseUser.photoURL || `https://ui-avatars.com/api/?name=${firebaseUser.displayName || firebaseUser.email}&background=DA9928&color=fff`,
  role: 'Admin', // Default role, can be customized
});

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      login: async (email: string, password: string) => {
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        const user = mapFirebaseUser(userCredential.user);
        set({ user, isAuthenticated: true });
      },
      signup: async (email: string, password: string) => {
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        const user = mapFirebaseUser(userCredential.user);
        set({ user, isAuthenticated: true });
      },
      loginWithGoogle: async () => {
        const result = await signInWithPopup(auth, googleProvider);
        const user = mapFirebaseUser(result.user);
        set({ user, isAuthenticated: true });
      },
      logout: async () => {
        await firebaseSignOut(auth);
        set({ user: null, isAuthenticated: false });
      },
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({ user: state.user, isAuthenticated: state.isAuthenticated }),
    }
  )
);

// Listen to auth state changes
onAuthStateChanged(auth, (firebaseUser) => {
  if (firebaseUser) {
    const user = mapFirebaseUser(firebaseUser);
    useAuthStore.setState({ user, isAuthenticated: true });
  } else {
    useAuthStore.setState({ user: null, isAuthenticated: false });
  }
});
