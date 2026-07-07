import { FaBoxOpen, FaHome, FaInfoCircle } from "react-icons/fa";
import { MdInventory2 } from "react-icons/md";
import { NavLink } from "react-router-dom";

function Sidebar() {
  const menuItems = [
    {
      name: "Dashboard",
      path: "/",
      icon: <FaHome />,
    },
    {
      name: "Productos",
      path: "/productos",
      icon: <FaBoxOpen />,
    },
    {
      name: "Acerca de",
      path: "/acerca",
      icon: <FaInfoCircle />,
    },
  ];

  return (
   <aside className="fixed left-0 top-0 w-64 h-screen bg-slate-900 text-white flex flex-col shadow-xl">

      {/* Logo */}
      <div className="p-6 border-b border-slate-700">
        <div className="flex items-center gap-3">
          <MdInventory2 className="text-4xl text-blue-400" />

          <div>
            <h1 className="text-xl font-bold">
              CRUD Productos
            </h1>

            <p className="text-sm text-slate-400">
              Sistema de Gestión
            </p>
          </div>
        </div>
      </div>

      {/* Menú */}
      <nav className="flex-1 px-4 py-6 space-y-2">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === "/"}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-300 ${
                isActive
                  ? "bg-blue-600 text-white shadow-lg"
                  : "text-slate-300 hover:bg-slate-800 hover:text-white"
              }`
            }
          >
            <span className="text-lg">{item.icon}</span>
            <span>{item.name}</span>
          </NavLink>
        ))}
      </nav>

      {/* Usuario */}
      <div className="border-t border-slate-700 p-5">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-full bg-blue-500 flex items-center justify-center font-bold">
            A
          </div>

          <div>
            <h2 className="font-semibold">
              Administrador
            </h2>

            <p className="text-sm text-slate-400">
              React + API
            </p>
          </div>
        </div>
      </div>

    </aside>
  );
}

export default Sidebar;