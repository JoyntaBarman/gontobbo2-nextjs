import React from 'react';
import Image from "next/image";

const Footer = () => {
    return (
        <footer className="bg-gray-900 text-gray-300 pt-6"
                style={{
                    maxWidth: '1440px'
                }}
        >
            <div className="grid mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">

                {/* Brand */}
                <div className="col-12 md:col-4 mb-4">
                    <div className={'flex items-center gap-2 mb-4'}>
                        <Image src="/images/logo.png" alt="Gontobbo" width={32} height={32} />
                        <h2 className="text-2xl font-bold text-green-400 m-0">
                            Gontobbo
                        </h2>
                    </div>
                    <p className="text-sm line-height-3">
                        Gontobbo is a learning platform for MCQs, short questions,
                        and educational blogs to help you prepare smarter.
                    </p>
                </div>

                {/* Quick Links */}
                <div className="col-12 md:col-4 mb-4">
                    <h3 className="text-lg font-semibold mb-3 text-white">
                        Quick Links
                    </h3>
                    <ul className="list-none p-0 m-0 text-sm">
                        <li className="mb-2">
                            <a href="/mcq" className="text-gray-300 hover:text-green-400 transition-duration-300">
                                MCQ
                            </a>
                        </li>
                        <li className="mb-2">
                            <a href="/short-questions" className="text-gray-300 hover:text-green-400 transition-duration-300">
                                Short Questions
                            </a>
                        </li>
                        <li className="mb-2">
                            <a href="/blogs" className="text-gray-300 hover:text-green-400 transition-duration-300">
                                Blogs
                            </a>
                        </li>
                    </ul>
                </div>

                {/* Support */}
                <div className="col-12 md:col-4 mb-4">
                    <h3 className="text-lg font-semibold mb-3 text-white">
                        Support
                    </h3>
                    <ul className="list-none p-0 m-0 text-sm">
                        <li className="mb-2">
                            <a href="/about" className="text-gray-300 hover:text-green-400 transition-duration-300">
                                About Us
                            </a>
                        </li>
                        <li className="mb-2">
                            <a href="/contact" className="text-gray-300 hover:text-green-400 transition-duration-300">
                                Contact
                            </a>
                        </li>
                        <li className="mb-2">
                            <a href="/privacy-policy" className="text-gray-300 hover:text-green-400 transition-duration-300">
                                Privacy Policy
                            </a>
                        </li>
                    </ul>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="border-top-1 border-gray-700 mt-4 py-3">
                <div className="flex flex-column md:flex-row justify-content-between align-items-center px-4 md:px-6 lg:px-8 max-w-7xl mx-auto">
                    <span className="text-sm">
                        © {new Date().getFullYear()} Gontobbo. All rights reserved.
                    </span>
                    <span className="text-sm mt-2 md:mt-0">
                        Made with ❤️ for learners
                    </span>
                </div>
            </div>
        </footer>
    );
};

export default Footer;