import { useEffect, useState } from "react";
import app from "../firebase/firebase.config";
import { createUserWithEmailAndPassword, getAuth, onAuthStateChanged, signInWithEmailAndPassword, signOut, updateProfile, GoogleAuthProvider, signInWithPopup, signInWithRedirect, getRedirectResult } from "firebase/auth";
import AuthContext from "./AuthContext";

const auth = getAuth(app);
// Localize Google's consent UI to the user's device/browser language
auth.useDeviceLanguage?.();
const googleProvider = new GoogleAuthProvider();

const AuthProvider = ({children}) => {
    const [user,setUser] = useState(null);
    const [loading,setLoading] = useState(true);

    

    const createNewUser = (email,password) => {
        setLoading(true);
        return createUserWithEmailAndPassword(auth,email,password)
    }
    const userLogin=(email,password) =>{
        setLoading(true)
        return signInWithEmailAndPassword(auth,email,password);

    }
    const logOut=()=> {
        setLoading(true)
        return signOut(auth)
    }
    const googleSignIn = async () => {
        try {
            setLoading(true);
            // Trying popup first 
            return await signInWithPopup(auth, googleProvider);
        } catch (err) {
            // Fallback for popup-blocked environments 
            if (err?.code === "auth/popup-blocked") {
                await signInWithRedirect(auth, googleProvider);
                return; 
            }
            setLoading(false);
            throw err;
        }
    }
    const updateUserProfile = (updatedData) => {
        return updateProfile(auth.currentUser, updatedData)

    }
    
    const authInfo = {
        user,
        setUser,
        createNewUser,
        logOut,
        userLogin,
        googleSignIn,
        loading,
        updateUserProfile
    }
    useEffect(() => {
       // If a redirect flow was used, we will capture the result once on load
       getRedirectResult(auth).catch(() => {});

       const unsubscribe = onAuthStateChanged(auth, currentUser => {
            setUser(currentUser);
            setLoading(false);
        })
        return ()=> {
            unsubscribe();
        }

    },[]);
    return (
        <AuthContext.Provider value={authInfo}>
{children}
        </AuthContext.Provider>
    );
};

export default AuthProvider;