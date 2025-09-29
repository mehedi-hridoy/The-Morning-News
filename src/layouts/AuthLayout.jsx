import React from 'react';
import { Outlet } from 'react-router';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const AuthLayout = () => {
    return (
        <div className='font-poppins bg-[#F3F3F3]'>
            <header className='py-3 w-11/12 mx-auto'>
                <Navbar></Navbar>
            </header>
            <Outlet></Outlet>
            <div className='w-11/12 mx-auto'>
                <Footer />
            </div>
        </div>
    );
};

export default AuthLayout;