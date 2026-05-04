import React from "react";

// About component receives image and description from App.jsx
function About({ image, about }) {
  return (
    <aside>
      <img src={image} alt="blog logo" width="250" />
      <p>{about}</p>
    </aside>
  );
}

export default About;