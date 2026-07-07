import { FaBell, FaUserCircle } from "react-icons/fa";

function TopBar({ title }) {
  const fechaActual = new Date().toLocaleDateString("es-DO", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <header className="bg-white shadow-sm border-b border-slate-200 px-8 py-5 flex items-center justify-between">

      {/* Título */}
      <div>
        <h1 className="text-3xl font-bold text-slate-800">
          {title}
        </h1>

        <p className="text-sm text-slate-500 capitalize">
          {fechaActual}
        </p>
      </div>

      {/* Usuario */}
      <div className="flex items-center gap-6">

        <button className="relative text-slate-600 hover:text-blue-600 transition">
          <FaBell size={20} />
          <span className="absolute -top-1 -right-2 w-2.5 h-2.5 bg-red-500 rounded-full"></span>
        </button>

        <div className="flex items-center gap-3">
          <FaUserCircle className="text-4xl text-blue-600" />

          <div className="text-right">
            <h2 className="font-semibold text-slate-800">
              Administrador
            </h2>

            <p className="text-sm text-slate-500">
              React + REST API
            </p>
          </div>
        </div>

      </div>

    </header>
  );
}

export default TopBar;