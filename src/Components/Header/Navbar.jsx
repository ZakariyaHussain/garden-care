import React, { use } from 'react';
import { Link, NavLink } from 'react-router';
import { AuthContext } from '../../Contexts/AuthContext';
import './Header.css'
import Swal from 'sweetalert2';
import { MdDarkMode } from "react-icons/md";
import { CiLight } from "react-icons/ci";

const Navbar = () => {

    const { user, userSignOut } = use(AuthContext);
    const photo = user.photoURL;
    console.log(photo);
    //console.log(user, userSignOut);
    const links = <>
        <li><NavLink to='/'>Home</NavLink></li>
        <li><NavLink to='/allplants'>All Plants</NavLink></li>
        <li><NavLink to='/addplant'>Add Plant</NavLink></li>
        <li><NavLink to='/myplants'>My Plants</NavLink></li>

    </>

    //dark mode
    const darkMode = () => {
        const element = document.body;
        element.classList.toggle("dark-mode");
    }

    const handleSignout = () => {
        userSignOut()
            .then(() => {
                //console.log('Signout Successful');

            })
            .then(error => {
                //console.log(error);
                return (error.message);
            })
    }

    return (
        <div className="navbar bg-base-100 text-black shadow-sm px-5 mx-auto">
            <div className="navbar-start">
                <div className="dropdown">
                    <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                    </div>
                    <ul
                        tabIndex={0}
                        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                        {
                            links
                        }
                    </ul>
                </div>
                <a className="btn btn-ghost text-xl">Garden<span className='text-green-400'>Care</span></a>
            </div>
            <div className="navbar-center hidden lg:flex">
                <ul className="menu menu-horizontal px-1">
                    {
                        links
                    }
                </ul>
            </div>

            <div className="navbar-end">
                {user ? <>
                    <div className='flex items-center gap-4'>
                        <span>{user.photoURL}</span>
                        <a onClick={handleSignout} className="btn mr-4">Logout</a>
                    </div>
                </> : <>
                    <Link to='/login'> <button className='btn mr-4'>Login</button></Link>
                    <Link to='/register'> <button className='btn mr-4'>Register</button></Link>
                </>}
                {/* dark mode button */}
                <button onClick={darkMode} className='btn'>Dark/Light</button>

            </div>
        </div>
    );
};

export default Navbar;