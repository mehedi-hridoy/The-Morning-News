import React, { useContext, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import AuthContext from "../provider/AuthContext";
import { FaGoogle } from "react-icons/fa";
const Login = () => {
  
  const { userLogin, setUser, googleSignIn } = useContext(AuthContext);

    const [error,setError] = useState({}); 
    const location = useLocation();
    const navigate = useNavigate();
    
    const handleSubmit=(e)=> {
        e.preventDefault();
        const form = e.target;
        const email = form.email.value;
        const password = form.password.value;
       
        
        userLogin(email,password)
        .then(result => {
            const user = result.user;
            setUser(user);
            navigate(location?.state ? location.state: "/");
        })
        .catch((err) => {
       setError({...error, login: err?.code || err?.message || "Login failed"})
        })
    }
  const handleGoogle = () => {
    if (!googleSignIn) return;
    googleSignIn()
    .then(result => {
      const user = result.user;
      setUser(user);
      navigate(location?.state ? location.state: "/");
    })
    .catch((err) => {
      setError({...error, login: err?.code || err?.message || "Google sign-in failed"})
    })
  }
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="card bg-base-100 w-full max-w-lg shrink-0 rounded-none p-10">
        <h2 className="text-2xl font-semibold text-center">
          Login to Your Account
        </h2>
        <div className="card-body">
          <form onSubmit={handleSubmit}>
            <fieldset className="fieldset">
              <label className="label">Email</label>
              <input type="email" 
              name="email"
              className="input" placeholder="Email" />
              <label className="label">Password</label>
              <input type="password" 
              name="password"
              className="input" placeholder="Password" />
              {
                error.login && <label className="label text-sm text-red-600">
                {error.login}
              </label>
              }
              <div>
                <a className="link link-hover">Forgot password?</a>
              </div>
              <button type="submit" className="btn btn-neutral rounded-none mt-4">
                Login
              </button>
            </fieldset>
          </form>
          <div className="mt-4">
            <div className="divider text-xs">or</div>
            <button onClick={handleGoogle} type="button" className="btn w-full justify-center gap-2">
              <FaGoogle />
              <span>Login with Google</span>
            </button>
          </div>
          <p className="text-center font-semibold">Don't have an Account? <Link to="/auth/registration" className="text-red-500">Register</Link> </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
