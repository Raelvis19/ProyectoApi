import { FaBoxOpen, FaServer, FaHashtag } from "react-icons/fa";

function StatsCards({
  totalProductos = 0,
  ultimoId = "--",
  apiStatus = "Desconectada",
}) {
  const cards = [
    {
      titulo: "Total Productos",
      valor: totalProductos,
      icono: <FaBoxOpen className="text-3xl text-blue-600" />,
      color: "bg-blue-100",
    },
    {
      titulo: "Último ID",
      valor: ultimoId,
      icono: <FaHashtag className="text-3xl text-green-600" />,
      color: "bg-green-100",
    },
    {
      titulo: "Estado API",
      valor: apiStatus,
      icono: <FaServer className="text-3xl text-purple-600" />,
      color: "bg-purple-100",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
      {cards.map((card) => (
        <div
          key={card.titulo}
          className="bg-white rounded-xl shadow-md p-6 flex items-center justify-between hover:shadow-lg transition duration-300"
        >
          <div>
            <p className="text-slate-500 text-sm">
              {card.titulo}
            </p>

            <h2 className="text-3xl font-bold text-slate-800 mt-2">
              {card.valor}
            </h2>
          </div>

          <div className={`${card.color} p-4 rounded-full`}>
            {card.icono}
          </div>
        </div>
      ))}
    </div>
  );
}

export default StatsCards;