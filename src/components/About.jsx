import React from "react";

const About = () => {
  return (
    <section id="about" className="py-20 px-6 bg-gradient-to-r from-[#011019] to-[#022c2b]">
      <div className="container mx-auto">
        <h2 className="text-3xl font-bold text-center mb-2 text-gray-300">
          About <span className="text-outline">Me</span>
        </h2>

        <p className="text-gray-500 text-center mb-12">
          Get to know more about my background and experience.
        </p>

        <div className="bg-[#022c2b] backdrop-blur-md rounded-xl p-8 md:p-12 grid grid-cols-1 lg:grid-cols-2 gap-12 border border-white/20">
          {/* LEFT SIDE - WHO AM I */}
          <div>
            <h3 className="text-xl font-semibold mb-4 text-white">Who am I?</h3>

            <p className="text-slate-300 mb-4">
              I'm a passionate web developer and UI/UX designer with over 5
              years of experience creating digital experiences that users love.
              I specialize in frontend development and have worked with various
              companies and startups.
            </p>

            <p className="text-slate-300 mb-4">
              When I'm not coding, you can find me hiking, reading tech blogs,
              or experimenting with new design tools. I believe in continuous
              learning and staying updated with the latest industry trends.
            </p>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 text-gray-300">
              <div>
                <p>Name:</p>
                <p className="font-medium text-white">Hartomoro Uli Sinaga</p>
              </div>

              <div>
                <p>E-mail:</p>
                <p className="font-medium text-white">hartocks@gmail.com</p>
              </div>

              <div>
                <p>Phone No:</p>
                <p className="font-medium text-white">085325663491</p>
              </div>

              <div>
                <p>Availability:</p>
                <p className="font-medium text-white">Freelance</p>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE - MY EXPERIENCE */}
          <div className="flex flex-col">
            <h3 className="text-xl font-semibold mb-6 text-white">
              My Experience
            </h3>

            <div className="space-y-6">
              <div className="bg-white/5 backdrop-blur-sm rounded-xl p-5 border border-white/10">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-semibold text-white">
                      Front End Developer
                    </h4>
                    <p className="text-teal-400 text-sm">
                      Ministry of Finance
                    </p>
                  </div>
                  <span className="px-3 py-1 bg-teal-400/10 text-teal-400 rounded-full text-[10px] sm:text-sm">
                    2023-current
                  </span>
                </div>
              </div>

              <div className="bg-white/5 backdrop-blur-sm rounded-xl p-5 border border-white/10">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-semibold text-white">
                      Full Stack Developer
                    </h4>
                    <p className="text-teal-400 text-sm">
                      Ministry of Finance
                    </p>
                  </div>
                  <span className="px-3 py-1 bg-teal-400/10 text-teal-400 rounded-full text-[10px] sm:text-sm">
                    2022-Current
                  </span>
                </div>
              </div>

              <div className="bg-white/5 backdrop-blur-sm rounded-xl p-5 border border-white/10">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-semibold text-white">
                      UI/UX Designer
                    </h4>
                    <p className="text-teal-400 text-sm">
                      Ministry of Finance
                    </p>
                  </div>
                  <span className="px-3 py-1 bg-teal-400/10 text-teal-400 rounded-full text-[10px] sm:text-sm">
                    2022-2023
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
