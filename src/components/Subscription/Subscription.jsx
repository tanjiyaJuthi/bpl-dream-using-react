import React from 'react';
import bgShadow from '../../assets/bgShadow.png';

const Subscription = () => {
    return (
        <div className="max-w-7xl mx-4 lg:mx-auto mt-6 text-center border border-white rounded-2xl">
            <div className="border border-[#131313]/10 rounded-2xl m-4 p-10 lg:p-20 bg-cover bg-white" style={{ backgroundImage: `url(${bgShadow})` }}>
                <h2 className="font-bold text-xl lg:text-3xl">Subscribe to our Newsletter</h2>

                <p className="pt-4 pb-6 font-medium text-4 lg:text-[20px]">Get the latest updates and news right in your inbox!</p>

                <div className="flex justify-center gap-2">
                    <input type="text" className="input rounded-xl " placeholder="Enter your email" />
                    
                    <button className="btn border-0 text-black font-bold bg-linear-to-r from-[#ec9cbf] to-[#f6cb52] rounded-xl shadow-none">
                        Subscribe
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Subscription;