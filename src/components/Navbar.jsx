import React, { useContext, useState } from 'react';
import { Link } from 'react-router';
import userIcon from '../assets/user.png';
import AuthContext from '../provider/AuthContext';
const Navbar = () => {
    const {user,logOut} = useContext(AuthContext);
    const [open, setOpen] = useState(false);
    return (
        <div className='relative flex flex-wrap items-center justify-between gap-2'>
            {/* Left: user summary */}
            <div className="text-xs sm:text-sm text-base-content/70 truncate max-w-[40%] sm:max-w-none">
                {user?.displayName || user?.email || ""}
            </div>

            {/* Center: primary nav (hidden on mobile) */}
            <div className="nav hidden md:flex items-center gap-5">
                <Link to="/">Home</Link>
                <Link to="/career">Career</Link>
                <Link to="/about">About</Link>
            </div>

            {/* Right: auth + avatar + hamburger */}
            <div className="login flex items-center gap-2">
                <div className="">
                    {user?.email ? (
                        <div className='flex items-center gap-2'>
                            <img className='w-9 h-9 rounded-full object-cover' src={user?.photoURL || userIcon} alt="user" />
                            <p className='hidden sm:block text-sm truncate max-w-[160px]'>{user?.displayName || user?.email}</p>
                        </div>
                    ) : (
                        <img className='w-8 h-8' src={userIcon} alt="user" />
                    )}
                </div>
                {user?.email ? (
                    <button onClick={logOut} className='btn btn-neutral btn-sm rounded-none'>Logout</button>
                ) : (
                    <Link to="/auth/login" className='btn btn-neutral btn-sm rounded-none'>Login</Link>
                )}

                {/* Hamburger for mobile */}
                <button className='md:hidden btn btn-ghost btn-sm' aria-label='Toggle menu' onClick={() => setOpen(v => !v)}>
                    ☰
                </button>
            </div>

            {/* Mobile dropdown menu */}
            {open && (
                <div className='md:hidden basis-full mt-2 border-t border-base-300 pt-2 flex flex-col gap-2'>
                    <Link onClick={() => setOpen(false)} to="/">Home</Link>
                    <Link onClick={() => setOpen(false)} to="/career">Career</Link>
                    <Link onClick={() => setOpen(false)} to="/about">About</Link>
                </div>
            )}
        </div>
    );
};

export default Navbar;