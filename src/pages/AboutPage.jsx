import React from 'react';
import Topbar from "../components/Topbar";

const About = () => {
    return (
        <>
        <Topbar title="About" ></Topbar>       
         <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        height: "80vh",
      }}
    >
      <label style={{ color: "green", fontSize: "24px", fontWeight: "600" }}>
        ABOUT PAGE
      </label>
    </div>
    </>
    )
}

export default About;