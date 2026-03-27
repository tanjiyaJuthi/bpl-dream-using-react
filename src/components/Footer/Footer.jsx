import React from 'react';
import logoFooter from '../../assets/logoFooter.png';

const Footer = () => {
    return (
        <div className="bg-[#06091A]">
            <div className="text-white/60 text-[12px] lg:text-[16px] mt-50 lg:mt-88">
                <div className="max-w-7xl mx-4 lg:mx-auto pb-10 lg:pb-18 pt-24 lg:pt-60">
                    <img src={logoFooter} alt="BPL" className="mx-auto mt-8.5 mb-8 lg:mb-16" />

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 justify-between px-10 lg:px-35">
                        <div>
                            <p className="font-semibole text-[14px] lg:text-[18px] text-white">About Us</p>

                            <p>We are a passionate team dedicated to providing the best services to our customers.</p>
                        </div>

                        <div>
                            <p className="font-semibole text-[14px] lg:text-[18px] text-white">Quick Links</p>
                            <ul>
                                <li><a href="#">Home</a></li>
                                <li><a href="#">Services</a></li>
                                <li><a href="#">About</a></li>
                                <li><a href="#">Contact</a></li>
                            </ul>
                        </div>

                        <div>
                            <p className="font-semibole text-[14px] lg:text-[18px] text-white">Subscribe</p>

                            <p>Subscribe to our newsletter for the latest updates.</p>

                            <div className="join">
                                <input type="text" className="input rounded-l-xl rounded-r-none" placeholder="Enter your email" />
                                
                                <button className="btn border-0 text-black font-bold bg-linear-to-r from-[#ec9cbf] to-[#f6cb52] rounded-r-xl rounded-l-none shadow-none">
                                    Subscribe
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                <hr />

                <div className="text-center">
                    <p className="p-6">@2024 Your Company All Rights Reserved.</p>
                </div>
            </div>
        </div>
    );
};

export default Footer;