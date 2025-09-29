import React, { useContext } from 'react';
import { FaGoogle } from "react-icons/fa";
import AuthContext from "../provider/AuthContext";

const SocialLogin = () => {
    return (
        <div>
            <h2 className='font-semibold mb-3'>Login With</h2>
            <div className="space-y-2">
                <GoogleButton />
            </div>
        </div>
    );
};

export default SocialLogin;

const GoogleButton = () => {
    const { googleSignIn, setUser } = useContext(AuthContext);
    const handleGoogle = () => {
        if (!googleSignIn) return;
        googleSignIn()
            .then(result => {
                const user = result.user;
                setUser?.(user);
            })
            .catch(err => {
                console.error("Google sign-in error:", err?.code || err?.message || err);
                alert(err?.message || "Google sign-in failed");
            });
    };
    return (
        <button onClick={handleGoogle} className="btn w-full justify-center gap-2">
            <FaGoogle />
            <span>Login with Google</span>
        </button>
    );
};