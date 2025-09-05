import { NavLink } from "react-router-dom";

const navItems = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Skills", path: "/skills" },
  { name: "Projects", path: "/projects" },
  { name: "Contact", path: "/contact" },
];

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 border-b border-indigo-100/60 bg-white/70 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-6 md:px-8 py-4 flex justify-between items-center">
        <div className="text-2xl md:text-3xl font-extrabold tracking-tight text-brand-700">
          Yash Kumar
        </div>
        <ul
          className="flex items-center gap-3 md:gap-6 overflow-x-auto whitespace-nowrap max-w-full no-scrollbar"
          style={{ WebkitOverflowScrolling: 'touch', touchAction: 'pan-x' }}
        >
          {navItems.map((item) => (
            <li key={item.name} className="relative">
              <NavLink
                to={item.path}
                className={({ isActive }) =>
                  `${isActive ? "nav-link nav-link-active" : "nav-link"}`
                }
              >
                {item.name}
              </NavLink>
            </li>
          ))}
          <li>
            <a href="/contact" className="nav-cta">
              Let’s Talk
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
}
