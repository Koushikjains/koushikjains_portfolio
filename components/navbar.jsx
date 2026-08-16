"use client";
// @flow strict
import Link from "next/link";
import { useState } from "react";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  return (
    <nav className="bg-transparent">
      <div className="flex flex-wrap items-center justify-between py-5 relative">
        <div className="flex flex-shrink-0 items-center">
          <Link
            href="/"
            className="text-[#16f2b3] text-3xl font-bold min-h-[44px] min-w-[44px] flex items-center"
            onClick={closeMenu}
          >
            Koushik Jain S
          </Link>
        </div>

        {/* Hamburger Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden inline-flex items-center justify-center p-2 rounded-md text-[#16f2b3] hover:text-white focus:outline-none min-h-[44px] min-w-[44px]"
          aria-expanded={isOpen}
        >
          <span className="sr-only">Open main menu</span>
          <svg className="block h-7 w-7" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16m-7 6h7"} />
          </svg>
        </button>

        {/* Navigation Links */}
        <div className={`w-full md:block md:w-auto transition-all duration-300 ease-in-out ${isOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0 md:max-h-screen md:opacity-100 overflow-hidden md:overflow-visible"}`}>
          <ul className="mt-4 flex flex-col rounded-lg border border-[#1a1443] md:border-0 bg-[#0d1224] md:bg-transparent md:mt-0 md:flex-row md:space-x-1 md:text-sm md:font-medium p-4 md:p-0 shadow-lg md:shadow-none z-50">
            <li>
              <Link className="block px-4 py-2 md:py-2 no-underline outline-none hover:no-underline min-h-[44px] flex items-center" href="/#about" onClick={closeMenu}>
                <div className="text-sm text-white transition-colors duration-300 hover:text-pink-600">ABOUT</div>
              </Link>
            </li>
            <li>
              <Link className="block px-4 py-2 md:py-2 no-underline outline-none hover:no-underline min-h-[44px] flex items-center" href="/#experience" onClick={closeMenu}>
                <div className="text-sm text-white transition-colors duration-300 hover:text-pink-600">EXPERIENCE</div>
              </Link>
            </li>
            <li>
              <Link className="block px-4 py-2 md:py-2 no-underline outline-none hover:no-underline min-h-[44px] flex items-center" href="/#skills" onClick={closeMenu}>
                <div className="text-sm text-white transition-colors duration-300 hover:text-pink-600">SKILLS</div>
              </Link>
            </li>
            <li>
              <Link className="block px-4 py-2 md:py-2 no-underline outline-none hover:no-underline min-h-[44px] flex items-center" href="/#education" onClick={closeMenu}>
                <div className="text-sm text-white transition-colors duration-300 hover:text-pink-600">EDUCATION</div>
              </Link>
            </li>
            <li>
              <Link className="block px-4 py-2 md:py-2 no-underline outline-none hover:no-underline min-h-[44px] flex items-center" href="/#projects" onClick={closeMenu}>
                <div className="text-sm text-white transition-colors duration-300 hover:text-pink-600">PROJECTS</div>
              </Link>
            </li>
            <li>
              <Link className="block px-4 py-2 md:py-2 no-underline outline-none hover:no-underline min-h-[44px] flex items-center" href="/#contact" onClick={closeMenu}>
                <div className="text-sm text-white transition-colors duration-300 hover:text-pink-600">CONTACT</div>
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;