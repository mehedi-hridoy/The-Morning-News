import React, { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router';
import AuthContext from '../provider/AuthContext';
import { FaGoogle } from "react-icons/fa";

const Register = () => {
  const {createNewUser,  setUser, updateUserProfile, googleSignIn} = useContext(AuthContext);
    const navigate = useNavigate();
    const [error,setError] = useState({});
    const handleSubmit = (e) => {
        e.preventDefault();

        // get form data
        const form = new FormData(e.target);
        const name = form.get("name")
        const email= form.get("email")
        const password = form.get("password")
        const photo = form.get("photo")

        if(name.length < 5) {
            setError({...error, name: "must be more than 5 char long"})
            return

        }
        createNewUser(email,password)
        .then(result => {
            const user = result.user;
            setUser(user)
            
            updateUserProfile({displayName: name,photoURL: photo})
            .then(() => {
                navigate("/");
            })
            .catch((err) => {
                alert(err)
            })
        })
        .catch((error) => {
            const errorCode = error.code;
            const errorMessage = error.message;
            alert(errorCode,errorMessage)

        })

    }
    const handleGoogle = () => {
      if (!googleSignIn) return;
      googleSignIn()
        .then((result) => {
          const user = result.user;
          setUser(user);
          navigate("/");
        })
        .catch((err) => {
          console.error("Google sign-in failed:", err?.code || err?.message || err);
        });
    }
    return (
      <div className="min-h-screen flex items-center justify-center">
      <div className="card bg-base-100 w-full max-w-lg shrink-0 rounded-none p-10">
        <h2 className="text-2xl font-semibold text-center">
          Register Now!
        </h2>
        <div className="card-body">
          <form onSubmit={handleSubmit}>
            <fieldset className="fieldset">
              <label className="label" >Name</label>
              <input type="text" 
              className="input" placeholder="Name" name="name"/>
              {
                error.name &&  <label className="label text-xs text-rose-500" >{error.name}</label>
              }
               <label className="label" >Photo Url</label>
              <input type="text" name="photo" className="input" placeholder="Photo Url" />
               <label className="label" >Email</label>
              <input type="email" name="email" className="input" placeholder="Email" />
              <label className="label">Password</label>
              <input type="password" name="password" className="input" placeholder="Password" />
              <div>
                <a className="link link-hover">Forgot password?</a>
              </div>
              <button type="submit" className="btn btn-neutral rounded-none mt-4">
                Register
              </button>
            </fieldset>
          </form>
          <div className="mt-4">
            <div className="divider text-xs">or</div>
            <button onClick={handleGoogle} type="button" className="btn w-full justify-center gap-2">
              <FaGoogle />
              <span>Continue with Google</span>
            </button>
          </div>
          <p className="text-center font-semibold">Already Have an Account ?  <Link to="/auth/login" className="text-red-500">Login</Link> </p>
        </div>
      </div>
    </div>
    );
};

export default Register;