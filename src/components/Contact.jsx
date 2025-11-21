import React from "react";
import { IoLocationSharp } from "react-icons/io5";
import { MdEmail } from "react-icons/md";
import { ImInstagram } from "react-icons/im";
import { FaFacebook } from "react-icons/fa";
import { BsTwitter } from "react-icons/bs";
import { LiaLinkedin } from "react-icons/lia";
import { PiPhone } from "react-icons/pi";

const Contact = () => {
  return (
    <section
      id="contact"
      className="py-20 px-6 bg-gradient-to-r from-[#01191d] to-[#022c2b]"
    >
      <div className="container mx-auto">
        {/* JUDUL SECTION */}
        <h2 className="text-3xl font-bold text-center mb-2 text-gray-300">
          Get In <span className="text-outline">Touch</span>
        </h2>

        <p className="text-gray-500 text-center mb-12">
          The tools and technologies I use to bring idea to life.
        </p>

        {/* CARD BESAR */}
        <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-8 md:p-10 grid grid-cols-1 lg:grid-cols-2 gap-12 border border-white/20">
          {/* KOLOM KIRI – CONTACT DETAILS */}
          <div>
            <h3 className="text-xl font-semibold mb-6 text-white">
              Contact Details
            </h3>

            <div className="space-y-6">
              {/* LOCATION */}
              <div className="flex items-start">
                <div className="p-3 bg-white/10 backdrop-blur-3xl rounded-full mr-4 border border-white/20">
                  <IoLocationSharp className="text-white" />
                </div>

                <div>
                  <h4 className="text-white font-semibold">Location</h4>
                  <p className="text-slate-300">Indonesia, Jakarta</p>
                </div>
              </div>

              {/* EMAIL */}
              <div className="flex items-start">
                <div className="p-3 bg-white/10 backdrop-blur-3xl rounded-full mr-4 border border-white/20">
                  <MdEmail className="text-white" />
                </div>

                <div>
                  <h4 className="text-white font-semibold">E-mail</h4>
                  <p className="text-slate-300">hartomoulisinaga@gmail.com</p>
                </div>
              </div>

              {/* PHONE */}
              <div className="flex items-start">
                <div className="p-3 bg-white/10 backdrop-blur-3xl rounded-full mr-4 border border-white/20">
                  <PiPhone className="text-white" />
                </div>

                <div>
                  <h4 className="text-white font-semibold">Phone</h4>
                  <p className="text-slate-300">-</p>
                </div>
              </div>
            </div>

            {/* FOLLOW ME */}
            <div className="mt-8">
              <h4 className="font-semibold mb-4 text-white">Follow Me</h4>

              <div className="flex gap-4">
                <button className="p-3 bg-white/10 backdrop-blur-2xl rounded-full hover:bg-teal-500 text-white border border-white/20">
                  <ImInstagram />
                </button>

                <button className="p-3 bg-white/10 backdrop-blur-2xl rounded-full hover:bg-teal-500 text-white border border-white/20">
                  <FaFacebook />
                </button>

                <button className="p-3 bg-white/10 backdrop-blur-2xl rounded-full hover:bg-teal-500 text-white border border-white/20">
                  <BsTwitter />
                </button>

                <button className="p-3 bg-white/10 backdrop-blur-2xl rounded-full hover:bg-teal-500 text-white border border-white/20">
                  <LiaLinkedin />
                </button>
              </div>
            </div>
          </div>

          {/* KOLOM KANAN – FORM CONTACT */}
          <div>
            <h3 className="text-xl font-semibold mb-6 text-white">
              Send me a message
            </h3>

            <form className="space-y-4">
              <div>
                <label
                  htmlFor="name"
                  className="block mb-2 text-sm text-slate-300"
                >
                  Your Name
                </label>
                <input
                  id="name"
                  type="text"
                  className="w-full px-4 py-2 bg-white/10 rounded-lg border border-white/10 focus:outline-none focus:ring-2 focus:ring-teal-500"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block mb-2 text-sm text-slate-300"
                >
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  className="w-full px-4 py-2 bg-white/10 rounded-lg border border-white/10 focus:outline-none focus:ring-2 focus:ring-teal-500"
                />
              </div>

              <div>
                <label
                  htmlFor="subject"
                  className="block mb-2 text-sm text-slate-300"
                >
                  Subject
                </label>
                <input
                  id="subject"
                  type="text"
                  className="w-full px-4 py-2 bg-white/10 rounded-lg border border-white/10 focus:outline-none focus:ring-2 focus:ring-teal-500"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block mb-2 text-sm text-slate-300"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  className="w-full px-4 py-2 bg-white/10 rounded-lg border border-white/10 focus:outline-none focus:ring-2 focus:ring-teal-500 min-h-[120px]"
                ></textarea>
              </div>

              <button
                type="submit"
                className="px-6 py-2 rounded-full bg-gradient-to-r from-teal-400 to-teal-700 text-white"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
