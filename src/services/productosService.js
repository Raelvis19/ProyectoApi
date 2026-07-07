import api from "./api";

// Obtener todos los productos
export const obtenerProductos = async () => {
  const response = await api.get("/objects");
  return response.data;
};

// Crear producto
export const crearProducto = async (producto) => {
  const response = await api.post("/objects", producto);
  return response.data;
};

// Editar producto
export const actualizarProducto = async (id, producto) => {
  const response = await api.put(`/objects/${id}`, producto);
  return response.data;
};

// Eliminar producto
export const eliminarProducto = async (id) => {
  const response = await api.delete(`/objects/${id}`);
  return response.data;
};