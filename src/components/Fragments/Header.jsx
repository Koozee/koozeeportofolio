import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { motion } from "framer-motion";
import image from "/src/image";

export default function Header() {
  const handleDarkMode = (e) => {
    if (e.target.checked) {
      document.body.classList.add("dark");
    } else {
      document.body.classList.remove("dark");
    }
  };

  const [showNavbar, setShowNavbar] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const handleScroll = () => {
    if (window.scrollY > lastScrollY) {
      // Scrolling down
      setShowNavbar(false);
    } else {
      // Scrolling up
      setShowNavbar(true);
    }
    setLastScrollY(window.scrollY);
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [lastScrollY]);
  const [isOpen, setIsOpen] = useState(false);
  const toogleNavbar = () => {
    setIsOpen(!isOpen);
    // Toggle scroll pada html
    if (!isOpen) {
      document.documentElement.style.overflow = "hidden";
      document.documentElement.style.position = "fixed";
      document.documentElement.style.width = "100%";
      document.documentElement.style.top = `-${window.scrollY}px`;
    } else {
      const scrollY = document.documentElement.style.top;
      document.documentElement.style.overflow = "";
      document.documentElement.style.position = "";
      document.documentElement.style.width = "";
      document.documentElement.style.top = "";
      window.scrollTo(0, parseInt(scrollY || "0", 10) * -1);
    }
  };

  const handleNavClick = (e, id) => {
    e.preventDefault();
    setIsOpen(false);

    // Mengembalikan scroll browser ke normal
    const scrollY = document.documentElement.style.top;
    document.documentElement.style.overflow = "";
    document.documentElement.style.position = "";
    document.documentElement.style.width = "";
    document.documentElement.style.top = "";
    window.scrollTo(0, parseInt(scrollY || "0", 10) * -1);

    // Smooth scroll ke section
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  // Neobrutalism color palette for nav items
  const navColors = [
    "bg-[#FFDE4D]",    // Yellow
    "bg-[#A855F7] text-white", // Purple
    "bg-[#22C55E]",    // Green
    "bg-[#FF6B6B]",    // Coral
    "bg-white",        // White
  ];

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className={`fixed transition-all duration-500 ease-in-out 
            py-3 lg:py-4 px-4 md:px-10 lg:px-24 w-full h-max z-50
            bg-[#FFDE4D] dark:bg-slate-900
            border-b-4 border-black dark:border-white
            ${
              showNavbar
                ? "transform translate-y-0"
                : "transform -translate-y-full"
            }`}
    >
      <div className="container mx-auto flex justify-between items-center gap-3 h-max">
        <div className="flex items-center gap-4">
          <button
            onClick={toogleNavbar}
            className="md:hidden
                            border-2 border-black dark:border-white
                            bg-white dark:bg-slate-800
                            p-2.5 shadow-neo-sm
                            transition-all duration-150 cursor-pointer
                            hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-neo
                            active:translate-x-0 active:translate-y-0 active:shadow-none
                            relative z-50"
          >
            <Menu
              size={24}
              className="text-black dark:text-white"
            />
          </button>
          <a
            href="#"
            className="border-2 border-black dark:border-white bg-white px-2 py-1
                       shadow-neo-sm transition-all duration-150
                       hover:-translate-y-0.5 hover:shadow-neo
                       active:translate-y-0 active:shadow-none"
          >
            <img className="w-24 md:w-28 lg:w-32" src={image.logo} alt="logo" />
          </a>
        </div>

        {/* Desktop Navigation */}
        <motion.nav
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="hidden md:block"
        >
          <div className="flex items-center gap-2 lg:gap-3">
            <ul className="flex items-center gap-2 lg:gap-3">
              {["Home", "About Me", "Projects", "Journey", "Contact"].map(
                (item, index) => (
                  <li key={item}>
                    <a
                      href={`#${item.toLowerCase().replace(" ", "")}`}
                      onClick={(e) =>
                        handleNavClick(e, item.toLowerCase().replace(" ", ""))
                      }
                      className={`${navColors[index % navColors.length]}
                                  border-2 border-black dark:border-white
                                  px-4 py-1.5 text-sm lg:text-base font-bold font-mono
                                  shadow-neo-sm
                                  transition-all duration-150 cursor-pointer
                                  hover:-translate-y-1 hover:shadow-neo
                                  active:translate-y-0 active:shadow-none
                                  inline-block`}
                    >
                      {item}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>
        </motion.nav>

        {/* Mobile Navigation */}
        <motion.nav
          initial={{ x: '-100%' }}
          animate={{ x: isOpen ? '0%' : '-100%' }}
          transition={{ duration: 0.3 }}
          className={`fixed md:hidden top-0 left-0 h-screen w-3/4 max-w-sm
                    bg-[#FFDE4D] dark:bg-slate-900
                    border-r-4 border-black dark:border-white
                    shadow-neo-xl
                    transform transition-transform duration-100 ease-in-out
                    pt-24 px-6 z-50`}
        >
          {/* Tombol Close */}
          <button
            onClick={toogleNavbar}
            className="absolute top-6 right-6 
                            border-2 border-black dark:border-white
                            bg-white dark:bg-slate-800
                            p-2.5 shadow-neo-sm
                            transition-all duration-150
                            hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-neo
                            active:translate-x-0 active:translate-y-0 active:shadow-none"
          >
            <X
              size={24}
              className="text-black dark:text-white"
            />
          </button>

          <ul className="flex flex-col gap-4">
            {["Home", "About Me", "Projects", "Journey", "Contact"].map(
              (item, index) => (
                <li
                  key={item}
                  className={`transform transition-all duration-300 delay-[${
                    index * 100
                  }ms]
                                    ${
                                      isOpen
                                        ? "translate-x-0 opacity-100"
                                        : "-translate-x-8 opacity-0"
                                    }`}
                >
                  <a
                    href={`#${item.toLowerCase().replace(" ", "")}`}
                    onClick={(e) =>
                      handleNavClick(e, item.toLowerCase().replace(" ", ""))
                    }
                    className={`${navColors[index % navColors.length]}
                                border-2 border-black dark:border-white
                                px-4 py-2 text-lg font-bold font-mono
                                shadow-neo-sm
                                transition-all duration-150
                                hover:-translate-y-0.5 hover:shadow-neo
                                active:translate-y-0 active:shadow-none
                                block`}
                  >
                    {item}
                  </a>
                </li>
              )
            )}
          </ul>
        </motion.nav>

        {/* Overlay ketika mobile nav terbuka */}
        {isOpen && (
          <div
            onClick={toogleNavbar}
            className="fixed inset-0 bg-black/40 z-40 md:hidden"
          />
        )}

        {/* Dark Mode Toggle */}
        <div className="relative z-50">
          <input
            id="switch"
            className="sr-only"
            type="checkbox"
            onChange={handleDarkMode}
          />
          <label
            className="toggle relative w-12 h-12
                            border-2 border-black dark:border-white
                            bg-white dark:bg-slate-800
                            grid place-items-center cursor-pointer
                            shadow-neo-sm
                            transition-all duration-150
                            hover:-translate-y-0.5 hover:shadow-neo
                            active:translate-y-0 active:shadow-none"
            htmlFor="switch"
            style={{ borderRadius: 0 }}
          >
            <div className="icon icon--moon absolute transition-transform duration-500 delay-200 scale-0">
              <svg
                height="32"
                width="32"
                fill="#fff"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  clipRule="evenodd"
                  d="M9.528 1.718a.75.75 0 01.162.819A8.97 8.97 0 009 6a9 9 0 009 9 8.97 8.97 0 003.463-.69.75.75 0 01.981.98 10.503 10.503 0 01-9.694 6.46c-5.799 0-10.5-4.701-10.5-10.5 0-4.368 2.667-8.112 6.46-9.694a.75.75 0 01.818.162z"
                  fillRule="evenodd"
                ></path>
              </svg>
            </div>

            <div className="icon icon--sun absolute transition-transform duration-500 transform">
              <svg
                height="32"
                width="32"
                fill="#fcf003"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M12 2.25a.75.75 0 01.75.75v2.25a.75.75 0 01-1.5 0V3a.75.75 0 01.75-.75zM7.5 12a4.5 4.5 0 119 0 4.5 4.5 0 01-9 0zM18.894 6.166a.75.75 0 00-1.06-1.06l-1.591 1.59a.75.75 0 101.06 1.061l1.591-1.59zM21.75 12a.75.75 0 01-.75.75h-2.25a.75.75 0 010-1.5H21a.75.75 0 01.75.75zM17.834 18.894a.75.75 0 001.06-1.06l-1.59-1.591a.75.75 0 10-1.061 1.06l1.59 1.591zM12 18a.75.75 0 01.75.75V21a.75.75 0 01-1.5 0v-2.25A.75.75 0 0112 18zM7.758 17.303a.75.75 0 00-1.061-1.06l-1.591 1.59a.75.75 0 001.06 1.061l1.591-1.59zM6 12a.75.75 0 01-.75.75H3a.75.75 0 010-1.5h2.25A.75.75 0 016 12zM6.697 7.757a.75.75 0 001.06-1.06l-1.59-1.591a.75.75 0 00-1.061 1.06l1.59 1.591z"></path>
              </svg>
            </div>
          </label>
        </div>
      </div>
    </motion.header>
  );
}
