import React from "react";

const devsecopsServices = [
  "Ransomware Response",
  "Cloud Breach Forensics",
  "BEC Investigation",
  "Regulatory-Ready Reports",
];

function IncidentResponse() {
  return (
    <div>
      <section className="relative w-full py-14 flex items-center justify-center overflow-hidden bg-[#000000]">
        <div className="absolute left-40 w-[650px] h-[650px] rounded-full blur-[200px] z-10 pointer-events-none bg-[#C8912A30]"></div>
        <div className="relative w-full max-w-7xl mx-auto px-6 sm:px-10 flex flex-col lg:flex-row gap-10">
          {/* left  */}
          <div className="w-full lg:flex-1 space-y-4 flex flex-col items-center lg:items-start text-center lg:text-left">
            <p
              className="text-sm sm:text-base font-semibold sectionheading text-[#C8912A] animate-hero-reveal"
              style={{ animationDelay: "150ms" }}
            >
              Incident Response - DFIR - Breach Investigation
            </p>
            <h1 className="text-[#FFFFFF] animate-hero-reveal">
              Incident Response & Digital Forensics Services
            </h1>
            <p className="text-sm sm:text-[17px] font-medium leading-[26px] text-[#D1D1D1] animate-hero-reveal">
              ISECURION delivers comprehensive Incident Response and Digital
              Forensics & Incident Response (DFIR) services for ransomware
              attacks, business email compromise, data breaches, and cloud
              intrusions. Rapid scoping, forensic accuracy, and regulatory-ready
              outcomes.
            </p>

            <div>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-2 gap-y-2 animate-hero-reveal">
                {devsecopsServices.map((item, index) => (
                  <li
                    key={index}
                    className="text-sm font-normal flex items-center gap-2 text-[#D1D1D1]"
                  >
                    <span className=" w-[6px] h-[6px] bg-[#C8912A]"></span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          {/* right  */}
          <div className="w-full lg:flex-1 rounded-3xl px-8 py-4 bg-[#202123]">
            <div className="space-y-2">
              <h3 className="text-lg font-semibold text-[#FFFFFF]">
                Request DevSecOps Assessment Quote
              </h3>
              <p className="text-sm sm:text-base font-medium text-[#D9D9D9]">
                Get a tailored quote to secure your DevSecOps pipeline.
              </p>
            </div>
            <form action="" className="mt-5 space-y-5">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="w-full flex flex-col gap-2">
                  <label
                    htmlFor=""
                    className="text-sm font-normal  text-[#FEFEFE]"
                  >
                    Work Email <span className="text-[#E42F23]">*</span>
                  </label>
                  <input
                    type="email"
                    placeholder="youremail@gmail.com"
                    className="text-[13px] font-normal px-3 py-3 rounded-[10px] outline-none text-[#D1D1D1] bg-[#0A0303] border-[1.12px] border-[#262D3D]"
                  />
                </div>
                <div className="w-full flex flex-col gap-2">
                  <label
                    htmlFor=""
                    className="text-sm font-normal  text-[#FEFEFE]"
                  >
                    Company Name
                  </label>
                  <input
                    type="text"
                    placeholder="Company name"
                    className="text-[13px] font-normal  px-3 py-3  rounded-[10px] outline-none text-[#D1D1D1] bg-[#0A0303] border-[1.12px] border-[#262D3D]"
                  />
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="w-full flex flex-col gap-2 ">
                  <label
                    htmlFor=""
                    className="text-sm font-normal  text-[#FEFEFE]"
                  >
                    Service Type <span className="text-[#E42F23]">*</span>
                  </label>
                  <select className="text-[13px] font-normal  px-3 py-3 rounded-[10px] outline-none text-[#D1D1D1] bg-[#0A0303] border-[1.12px] border-[#262D3D]">
                    <option value="">Select Service Type</option>
                    <option value="devSecOps maturity assessment">
                      DevSecOps Maturity Assessment
                    </option>
                    <option value="CI/CD Pipeline Security">
                      CI/CD Pipeline Security
                    </option>
                    <option value="Cloud & Container Security">
                      Cloud & Container Security
                    </option>
                    <option value="IaC Security & Compliance Automation">
                      IaC Security & Compliance Automation
                    </option>
                    <option value="Full DevSecOps Implementation">
                      Full DevSecOps Implementation
                    </option>
                  </select>
                </div>
                <div className="w-full flex flex-col gap-2 ">
                  <label
                    htmlFor=""
                    className="text-sm font-normal  text-[#FEFEFE]"
                  >
                    Region <span className="text-[#E24B4A]">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="Select Region"
                    className="text-[13px] font-normal  px-3 py-3  rounded-[10px] outline-none text-[#D1D1D1] bg-[#0A0303] border-[1.12px] border-[#262D3D]"
                  />
                </div>
              </div>
              <div className="">
                <div className="flex items-center gap-3">
                  <span className="text-sm leading-5 text-[#E7E7E7]">
                    Captcha
                  </span>

                  <span className="flex h-[32px] min-w-[127px] items-center justify-center rounded-[5px] bg-[#E24B4A78] px-5 text-[13px] font-medium tracking-wide text-white">
                    ZRLD9Y
                  </span>
                </div>

                <input
                  id="captcha"
                  name="captcha"
                  type="text"
                  placeholder="Enter the text shown above"
                  required
                  className="text-sm font-normal mt-3 px-3 py-2.5 w-full rounded-[10px] border border-[#262D3D] bg-[#110404]   text-[#D1D1D1] outline-none placeholder:text-[#858585] "
                />
              </div>
              <div className="flex gap-3">
                <input
                  type="checkbox"
                  className="text-[15px] font-normal border border-[#D1D1D1] bg-none"
                />
                <p className="text-xs font-medium leading-[22px] text-[#D1D1D1]">
                  By clicking submit below, you agree to our Terms of Use and
                  Privacy Policy. Additionally, you consent to allow ISECURION
                  Technology & Consulting Pvt. Ltd. to store and process the
                  personal information submitted above to provide you the
                  content requested.
                </p>
              </div>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}

export default IncidentResponse;
