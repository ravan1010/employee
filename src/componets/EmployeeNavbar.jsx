
import { NavLink } from "react-router-dom";

const EmployeeNavbar = () => {
  const links = [
    {
      name: "Home",
      path: "/",
      icon: "⌂",
    },
    {
      name: "Profile",
      path: "/dashboard",
      icon: "♙",
    },
  ];

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex fixed left-0 top-0 h-screen w-60 lg:w-64 bg-white border-r border-gray-200 flex-col p-5 z-50">

        <h1 className="text-xl lg:text-2xl font-bold text-blue-600 mb-10">
          Employee Portal
        </h1>

        <nav className="space-y-2">
          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition ${
                  isActive
                    ? "bg-blue-600 text-white shadow-sm"
                    : "text-gray-600 hover:bg-gray-100"
                }`
              }
            >
              <span className="text-xl">{link.icon}</span>
              {link.name}
            </NavLink>
          ))}
        </nav>

        <div className="mt-auto text-xs text-gray-400">
          Employee Management System
        </div>

      </aside>

      {/* Mobile Bottom Navbar */}
      <nav className="md:hidden fixed bottom-0 left-0 w-full bg-white border-t border-gray-200 z-50 pb-[env(safe-area-inset-bottom)]">

        <div className="grid grid-cols-2 max-w-lg mx-auto">

          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end
              className={({ isActive }) =>
                `flex flex-col items-center justify-center py-3 gap-1 text-xs font-semibold transition ${
                  isActive
                    ? "text-blue-600"
                    : "text-gray-500"
                }`
              }
            >
              <span className="text-xl">{link.icon}</span>
              {link.name}
            </NavLink>
          ))}

        </div>

      </nav>
    </>
  );
};

export default EmployeeNavbar;
