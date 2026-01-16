import React from "react";

const Hero = () => {
    // @ts-ignore
    return (
        <section className=" text-white"

        >
            <div className="container mx-auto px-4 md:px-0 py-8 overflow-hidden"
                 style={{
                     maxWidth: '1440px'
                 }}
            >
                <div className="grid align-items-center min-h-screen">

                    {/* Left Content */}
                    <div className="col-12 md:col-6">
            <span className="text-primary font-semibold text-lg">
              Welcome to Gontobbo
            </span>

                        <h1 className="text-4xl md:text-5xl font-bold line-height-2 mt-3">
                            Build Smarter <br/>
                            <span className="text-primary">MCQ & Exam Systems</span>
                        </h1>

                        <p className="text-300 line-height-3 mt-4 mb-5">
                            Gontobbo helps you create, manage, and scale modern online exams
                            with powerful tools built using Next.js, MongoDB, and modern UI.
                        </p>

                        <div className="flex gap-3 flex-wrap">
                            <button className="p-button p-button-primary px-5 py-3">
                                Get Started
                            </button>
                            <button className="p-button p-button-outlined p-button-secondary px-5 py-3">
                                Learn More
                            </button>
                        </div>
                    </div>

                    {/* Right Illustration / Image */}
                    <div className="col-12 md:col-6 flex justify-content-center md:justify-content-end mt-6 md:mt-0">
                        <div
                            className=" border-round-xl p-6 shadow-4"
                            style={{ width: "100%", maxWidth: "420px" }}
                        >
                            <h3 className="text-xl font-semibold mb-3 text-primary">
                                Why Gontobbo?
                            </h3>
                            <ul className="list-none p-0 m-0 text-300 line-height-3">
                                <li className="mb-2">✔ Secure MCQ generation</li>
                                <li className="mb-2">✔ Role-based access</li>
                                <li className="mb-2">✔ Fast & scalable</li>
                                <li>✔ Modern UI & UX</li>
                            </ul>
                        </div>

                    </div>

                </div>
            </div>
        </section>
    );
};

export default Hero;
