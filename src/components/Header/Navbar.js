import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { MdFoodBank } from "react-icons/md";
import { IoMdMenu } from "react-icons/io";
import { useSidebarContext } from "../../context/sidebarContext";

const Navbar = () => {
  const { openSidebar } = useSidebarContext();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      style={{
        background: "#f97316",
        padding: "12px 40px",
        position: "sticky",
        top: 0,
        zIndex: 1000,
        transition: "all 0.3s ease",
        boxShadow: scrolled ? "0 2px 8px rgba(0,0,0,0.15)" : "none",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          color: "white",
        }}
      >
        {/* Left: Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <Link
            to="/"
            style={{
              display: "flex",
              alignItems: "center",
              textDecoration: "none",
              color: "white",
              fontSize: "22px",
              fontWeight: "700",
            }}
          >
            <MdFoodBank size={28} />
            <span style={{ marginLeft: "6px" }}>FastCook.</span>
          </Link>
        </div>

        {/* Right: Login | Google dropdown | Menu */}
        <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
          <Link
            to="/login"
            style={{
              color: "white",
              textDecoration: "none",
              fontWeight: "600",
              fontSize: "16px",
            }}
          >
            Login
          </Link>

          {/* ✅ Google renders its own icon/label + dropdown here */}
          <div id="google_translate_element"></div>

          <button
            type="button"
            onClick={() => openSidebar()}
            style={{
              background: "transparent",
              border: "none",
              color: "white",
              cursor: "pointer",
            }}
          >
            <IoMdMenu size={27} />
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
