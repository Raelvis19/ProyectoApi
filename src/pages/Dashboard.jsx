function Dashboard() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 via-white to-purple-100 p-6">
      <div className="bg-white rounded-3xl shadow-2xl p-10 max-w-2xl w-full text-center transform transition duration-500 hover:scale-105 animate-fadeIn">

        <div className="mb-6">
          <div className="w-24 h-24 mx-auto rounded-full bg-gradient-to-r from-blue-600 to-purple-600 flex items-center justify-center shadow-lg animate-bounce">
            <span className="text-white text-4xl font-bold">
              RP
            </span>
          </div>
        </div>

        <h1 className="text-4xl font-extrabold text-gray-800 mb-4">
          Dashboard Proyecto API
        </h1>

        <p className="text-xl text-gray-600 mb-6">
          Bienvenido al sistema desarrollado por
        </p>

        <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 text-transparent bg-clip-text">
          Raelvis Paulino
        </h2>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">

          <div className="p-5 rounded-xl bg-blue-50 hover:bg-blue-100 transition">
            <h3 className="font-bold text-blue-700">
              API
            </h3>
            <p className="text-sm text-gray-600">
              Gestión de datos
            </p>
          </div>

          <div className="p-5 rounded-xl bg-purple-50 hover:bg-purple-100 transition">
            <h3 className="font-bold text-purple-700">
              React
            </h3>
            <p className="text-sm text-gray-600">
              Interfaz dinámica
            </p>
          </div>

          <div className="p-5 rounded-xl bg-green-50 hover:bg-green-100 transition">
            <h3 className="font-bold text-green-700">
              Tailwind
            </h3>
            <p className="text-sm text-gray-600">
              Diseño moderno
            </p>
          </div>

        </div>

      </div>
    </div>
  );
}

export default Dashboard;