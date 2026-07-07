import React from 'react';

const Acerca = () => {
  return (
    <div className="p-10 font-sans text-slate-700">
      <h1 className="text-4xl font-bold mb-5 text-slate-900">
        🚀 Acerca del Proyecto
      </h1>
      
      <p className="text-lg leading-relaxed max-w-2xl">
        ¡Si estás viendo esta página, significa que tu sistema de rutas en 
        <strong className="font-semibold text-blue-600"> React Router</strong> está funcionando perfectamente!
      </p>
      
      <div className="mt-8 p-5 bg-slate-100 rounded-xl border-l-4 border-blue-500 shadow-sm">
        <h3 className="m-0 mb-3 font-bold text-lg text-slate-800">💡 Estado del Debug:</h3>
        <ul className="m-0 pl-5 list-disc space-y-2">
          <li>Ruta de archivo: <code className="bg-slate-200 text-slate-800 px-2 py-0.5 rounded text-sm font-mono">src/pages/Acerca.jsx</code></li>
          <li>Enrutamiento: <strong className="text-green-600">Correcto</strong></li>
          <li>Estilos: <strong className="text-cyan-600">Tailwind CSS Activo 🎨</strong></li>
        </ul>
      </div>

      <p className="mt-10 text-slate-500">
        Hecho por: <span className="font-bold text-blue-500">Raelvis</span>
      </p>
    </div>
  );
};

export default Acerca;