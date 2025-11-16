import { TeamLead } from "../utils";
import { useEffect, useRef } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
gsap.registerPlugin(ScrollTrigger, useGSAP);
const TeamPage = () => {
  //Lenis setup
  const lenis = new Lenis();
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });
  gsap.ticker.lagSmoothing(0);

  //Refs for initial and final cards
  const initialCard = useRef<HTMLDivElement[]>([]);
  const finalCard = useRef<HTMLDivElement[]>([]);
  //Functions to add cards to our refs
  const addToRef = (el: HTMLDivElement | null) => {
    if (el && !initialCard.current.includes(el)) {
      initialCard.current.push(el);
    }
  };
  const addFinal = (el: HTMLDivElement | null) => {
    if (el && !finalCard.current.includes(el)) {
      finalCard.current.push(el);
    }
  };
  //Animation
  useGSAP(() => {
    if (!initialCard.current.length) return;
    if (!finalCard.current.length) return;
    let progress;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".main",
        start: "top top",
        end: "5000 top",
        pin: true,
        scrub: true,
        immediateRender: false,
        onUpdate: (self) => {
          progress = self.progress;
        },
      },
    });
    tl.from(initialCard.current, {
      yPercent: 100,
      opacity: 0,
      ease: "power3.out",
      stagger: 0.1,
      duration: 1,

      onComplete: () => console.log("First animation finished"),
    });
    tl.fromTo(
      finalCard.current,
      {
        scale: 0.5,
      },
      {
        x: 0,
        scale: 1,
        stagger: 0.15,
        duration: 1,

        ease: "power1.out",
      }
    );

    return () => {
      tl.scrollTrigger?.kill();
      tl.kill();
      console.log("I killed my flower , I couldn't keep it alive");
    };
  }, []);
  return (
    <>
      <section className="intro min-h-screen w-full overflow-hidden p-4">
        <h1>Faces Behind the Frame</h1>
      </section>

      {/* Main section */}
      <section className="main h-screen bg-base-100 overflow-hidden">
        <div className="initial-card grid grid-cols-3 gap-2 h-full">
          {TeamLead.map((item, index) => (
            <div key={index} className="relative col-span-1 h-full">
              {/* Initial cards */}
              <div
                ref={addToRef}
                className="absolute z-1 inset-0 flex items-center justify-center border-2 border-gray-600 border-dashed "
              >
                <h1 className="text-base-300 ">{item.initial}</h1>
              </div>
              {/* Final cards */}
              <div
                ref={addFinal}
                className="team-section absolute translate-x-${
                  index * 100
                }% z-2  w-full h-full inset-0 bg-base-200 py-8 text-center"
                style={{ transform: `translateX(${(index + 1) * 400}%)` }}
              >
                <div className="team-image w-[80%] mx-auto ">
                  <img
                    src={item.img}
                    alt="Team-Lead-1"
                    className="object-contain w-full aspect-square "
                  />
                </div>
                <div className="team-info flex flex-col items-center justify-center mt-10">
                  <p className="uppercase lg:text-[16px] xl:text-[20px]">
                    ({item.role})
                  </p>
                  <h1 className="text-base-300 lg:text-6xl xl:text-8xl">
                    {item.fName} <br />{" "}
                    <span className="text-base-100 ">{item.lName}</span>
                  </h1>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="outro min-h-screen w-full p-4 overflow-hidden">
        <h1>Where Vision Becomes Work</h1>
      </section>
    </>
  );
};
export default TeamPage;
