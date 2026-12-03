import herobackground from "../../assets/casestudies/Hero.svg";
function Careers() {
  return (
    <div className="bg-[#060D1B]">
      {/* hero section  */}
      <section className="w-full">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <div className="flex-1">
            <p className="text-sm sm:text-base font-semibold sectionheading text-[#0FEADB]">
              CAREERS AT ISECURION
            </p>
            <h1 className="text-[#FFFFFF]">
              Be Part of What Secures{" "}
              <span className="text-[#0FEADB]">Tomorrow</span>.
            </h1>
            <p>
              Work on real security challenges, explore emerging threats, and
              help organisations build stronger cyber resilience.
            </p>
          </div>
          <div className="flex-1"></div>
        </div>
      </section>
      {/* why join us  */}
      <section className="py-14 w-full bg-[#00000040]">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 flex flex-row gap-8">
          <div className="w-[3px] bg-linear-to-b from-[#29559D] to-[#15B3A4]"></div>
          <div className="space-y-4">
            <p className=" flex items-center gap-3 text-sm font-semibold tracking-widest text-[#0FEADB]">
              <span className="inline-flex h-[1.5px] w-[28px] bg-[#15B3A4] "></span>
              WHY JOIN US
            </p>
            <p className="max-w-3xl text-lg font-semibold text-[#FFFFFF]">
              Security demands curiosity, precision and the courage to think
              differently.{" "}
              <span className="text-[#0F66EA]">
                {" "}
                We want people who question, explore and turn expertise into
                impact.
              </span>
            </p>
            <p className="max-w-4xl text-[17px] font-medium leading-[28px] text-[#D9D9D9]">
              At ISECURION, you'll work on real security challenges, learn
              alongside experienced professionals and contribute to work that
              helps organisations stay resilient.
            </p>
          </div>
        </div>
      </section>
      <section className="py-14 w-full bg-linear-to-b from-[#181E29] to-[#000000]">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <div>
            <p className="">THE ISECURION EXPERIENCE</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Careers;
