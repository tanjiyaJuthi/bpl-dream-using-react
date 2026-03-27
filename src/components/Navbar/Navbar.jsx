import React from 'react';
import Currency from '../../assets/Currency.png';
import logo from '../../assets/logo.png';

const Navbar = ({coin}) => {
    return (
        <div className="max-w-7xl mx-4 lg:mx-auto mt-0 lg:mt-12.5">
            <div className="navbar">
                <div className="navbar-start">
                    <div className="dropdown">
                        <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" />
                            </svg>
                        </div>

                        <ul
                        tabIndex="-1"
                        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                            <li><a href="#">Home</a></li>
                            <li><a href="#">Fixture</a></li>
                            <li><a href="#">Teams</a></li>
                            <li><a href="#">Schedules</a></li>
                        </ul>
                    </div>

                    <a className="text-xl p-0">
                        <img src={logo} alt="BPL Dream" className="h-10 w-auto object-contain" />
                    </a>
                </div>

                <div className="navbar-end flex items-center gap-2">
                    <ul className="menu menu-horizontal px-1 hidden lg:flex">
                        <li><a href="#">Home</a></li>
                        <li><a href="#">Fixture</a></li>
                        <li><a href="#">Teams</a></li>
                        <li><a href="#">Schedules</a></li>
                    </ul>

                    <div className="flex justify-between items-center gap-2 font-bold text-xl px-5 py-4 border border-[#131313]/10 rounded-2xl">
                        <span>{coin} Coins</span>
                        <img src={Currency} alt="Currency" className="h-6 w-6" />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Navbar;