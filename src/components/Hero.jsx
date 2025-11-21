import React, { Fragment } from "react";
import AnimatedTitles from "./utils/AnimatedTitles";
import { FaFacebook } from "react-icons/fa";
import { BsWhatsapp, BsTwitter } from "react-icons/bs";
import { LiaLinkedin } from "react-icons/lia";

const Hero = () => {
  return (
    <Fragment>
        <section
            id="home"
            className="relative min-h-screen flex items-center justify-center pt-16 pb-20"
        >
            <div className="absolute inset-0 bg-[url('./assets/harto.jpg')] bg-center bg-cover bg-no-repeat"></div>
            <div className="absolute inset-0"></div>

            {/* content */}
            <div className="relative z-10 container mx-auto px-6 flex flex-col md:flex-row items-center">
            <div className="flex-1 text-center md:text-left">
                <h3 className="text-lg font-light capitalize tracking-wide text-teal-500">
                I'm Hartomoro Uli Sinaga
                </h3>
                <AnimatedTitles/>
                <p className="mt-4 text-gray-300 max-w-xl">
                I create beautiful, functional website and applications with modern technologies. Let's works together your ideas to
                </p>

                <div className="mt-6 flex flex-wrap gap-4 text-sm font-medium text-gray-400">
                <span className="px-4 py-2 bg-white/10 backdrop-blur-md rounded-full">Web Design</span>
                <span className="px-4 py-2 bg-white/10 backdrop-blur-md rounded-full">Frontend Development</span>
                <span className="px-4 py-2 bg-white/10 backdrop-blur-md rounded-full">UI/UX Design</span>
                </div>

                <div className="flex text-gray-400 gap-5 mt-8 justify-center md:justify-start">
                <button className="p-3 bg-white/10 rounded-full hover:bg-teal-400 transition-colors">
                    <FaFacebook />
                </button>

                <button className="p-3 bg-white/10 rounded-full hover:bg-teal-400 transition-colors">
                    <BsWhatsapp />
                </button>

                <button className="p-3 bg-white/10 rounded-full hover:bg-teal-400 transition-colors">
                    <LiaLinkedin />
                </button>

                <button className="p-3 bg-white/10 rounded-full hover:bg-teal-400 transition-colors">
                    <BsTwitter />
                </button>
                </div>
                <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <button className="px-6 cursor-pointer py-2 text-sm rounded-full bg-gradient-to-r from-teal-400 to-teal-700 font-light text-white hover:opacity-70 transition-opacity">
                    View My Works
                </button>

                <button className="px-6 py-2 cursor-pointer text-sm rounded-full bg-white/10 backdrop-blur-md font-light text-white hover:opacity-70 transition-opacity">
                    Download CV
                </button>
                </div>

            </div>
            </div>

        </section>
    </Fragment>
  );
};

export default Hero;
