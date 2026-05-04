import React from "react";

// Header component receives blog name from App.jsx
function Header({ name }) {
  return (
    <header>
      <h1>{name}</h1>
    </header>
  );
}

export default Header;