import { useRef } from "react";
import "./App.css";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function App() {
  const textRef = useRef(null);
  const section2Ref = useRef(null);

 useGSAP(() => {
  gsap.to(textRef.current, {
    xPercent: -260,

    scrollTrigger: {
      trigger: section2Ref.current,
      start: "top top",
      end: "+=300%",
      scrub: 2,
      pin: true,
      markers: false,

    
      snap: {
        snapTo: 1,        
        duration: 1,
      }
    },
  });
}, []);


  return (
    <>
      {/* Section 1 - Hero */}
      <section
        style={{
          height: "100vh",
          background: "#0f172a",
          color: "white",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          padding: "0 20px",
        }}
      >
        <h1 style={{ fontSize: "64px", marginBottom: "10px" }}>
          We Build Digital Experiences
        </h1>
        <p style={{ fontSize: "20px", maxWidth: "700px", opacity: 0.8 }}>
          Modern websites, mobile apps, and scalable digital solutions to help
          your brand grow and stand out in the digital world.
        </p>

        <button
          style={{
            marginTop: "30px",
            padding: "14px 28px",
            fontSize: "18px",
            borderRadius: "8px",
            border: "none",
            background: "#38bdf8",
            cursor: "pointer",
          }}
        >
          Get Started
        </button>
      </section>

      {/* Section 2 - Experience Animation */}
      <section
        ref={section2Ref}
        style={{
          height: "100vh",
          background: "rgb(119,212,243)",
          overflow: "hidden",
        }}
      >
        <h1
          ref={textRef}
          style={{
            fontSize: "80vh",
            fontWeight: "600",
            textTransform: "uppercase",
            margin: 0,
            paddingTop:100,
            paddingLeft:200,
            whiteSpace: "nowrap",
          }}
        >
          SLOG SOLUTIONS
        </h1>
      </section>

      {/* Section 3 - CTA */}
      <section
        style={{
          height: "100vh",
          background: "#1e1b4b",
          color: "white",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
        }}
      >
        <h2 style={{ fontSize: "48px", marginBottom: "10px" }}>
          Let’s Create Something Amazing
        </h2>

        <p style={{ fontSize: "18px", maxWidth: "600px", opacity: 0.8 }}>
          Whether it’s a startup idea or a big enterprise project, we help you
          build reliable, scalable and powerful digital products.
        </p>

        <button
          style={{
            marginTop: "30px",
            padding: "14px 28px",
            fontSize: "18px",
            borderRadius: "8px",
            border: "none",
            background: "#fbbf24",
            cursor: "pointer",
          }}
        >
          Contact Us
        </button>
      </section>
    </>
  );
}

export default App;
