import React from 'react';
import bgShadow from '../../assets/bgShadow.png'; 
import bannerMain from '../../assets/bannerMain.png';

const Banner = () => {
    return (
        <div className="max-w-7xl mx-4 lg:mx-auto mt-6">
            <div className="hero-banner bg-[#131313] bg-cover bg-center vh-136.25 rounded-3xl py-10 lg:py-16 text-center" style={{ backgroundImage: `url(${bgShadow})` }}>
                <img src={bannerMain} alt="cricket" className="mx-auto" />

                <h1 className="font-bold  text-2xl lg:text-[40px] mt-6 text-white">Assemble Your Ultimate Dream 11 Cricket Team</h1>

                <p className="font-medium text-md lg:text-2xl text-white/70 mt-4 mb-6">Beyond Boundaries Beyond Limits</p>

                <div className="border border-white p-2 inline-block rounded-2xl">
                    <button className="btn border-0 text-black font-bold bg-linear-to-r from-[#ec9cbf] to-[#f6cb52] rounded-xl shadow-none">
                        Claim Free Credit
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Banner;