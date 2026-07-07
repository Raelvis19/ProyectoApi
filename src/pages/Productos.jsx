import { useEffect, useMemo, useState } from "react";
import { FaPlus } from "react-icons/fa";

import TopBar from "../components/TopBar";
import StatsCards from "../components/StatsCards";
import SearchBar from "../components/SearchBar";
import Button from "../components/Button";
import ProductTable from "../components/ProductTable";

import ProductModal from "../components/ProductModal";

import {
    obtenerProductos,
    crearProducto,
    actualizarProducto,
    eliminarProducto,
} from "../services/productosService";

function Productos() {
    const [productos, setProductos] = useState([]);
    const [buscar, setBuscar] = useState("");
    const [loading, setLoading] = useState(true);
    const [apiStatus, setApiStatus] = useState("Conectando...");
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [productoSeleccionado, setProductoSeleccionado] = useState(null);

    // Cargar productos (GET)
    const cargarProductos = async () => {
        try {
            setLoading(true);

            const data = await obtenerProductos();

            setProductos(data);
            setApiStatus("Conectada");
        } catch (error) {
            console.error("Error al obtener productos:", error);
            setApiStatus("Error");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        cargarProductos();
    }, []);

    const abrirNuevoProducto = () => {
        setProductoSeleccionado(null);
        setIsModalOpen(true);
    };

    const cerrarModal = () => {
        setIsModalOpen(false);
        setProductoSeleccionado(null);
    };

    const guardarProducto = async (producto) => {
        try {
            const respuesta = await crearProducto(producto);

            console.log("Producto creado:", respuesta);

            cerrarModal();

            await cargarProductos();

            alert("Producto agregado correctamente.");
        } catch (error) {
            console.error(error);
            alert("Error al guardar el producto.");
        }
    };
    const editarProducto = (producto) => {
        setProductoSeleccionado(producto);
        setIsModalOpen(true);
    };

    const actualizarProductoHandler = async (productoActualizado) => {
        try {

            const respuesta = await actualizarProducto(
                productoSeleccionado.id,
                productoActualizado
            );

            setProductos((prev) =>
                prev.map((producto) =>
                    producto.id === productoSeleccionado.id
                        ? respuesta
                        : producto
                )
            );

            cerrarModal();

            alert("Producto actualizado correctamente.");

        } catch (error) {
            console.error("Error completo:", error);

            if (error.response) {
                console.log("Status:", error.response.status);
                console.log("Respuesta:", error.response.data);
            }

            alert("Error al actualizar.");
        }
    };

    const eliminarProductoHandler = async (producto) => {

        const confirmar = window.confirm(
            `¿Deseas eliminar "${producto.name}"?`
        );

        if (!confirmar) return;

        try {

            await eliminarProducto(producto.id);

            setProductos((prevProductos) =>
                prevProductos.filter((p) => p.id !== producto.id)
            );

            alert("Producto eliminado correctamente.");

        } catch (error) {

            console.error("Error:", error);

            if (error.response) {
                console.log(error.response.data);
            }

            alert("No se pudo eliminar el producto.");
        }

    };
    // Filtrar productos
    const productosFiltrados = useMemo(() => {
        return productos.filter((producto) =>
            producto.name?.toLowerCase().includes(buscar.toLowerCase())
        );
    }, [productos, buscar]);

    // Obtener el último ID
    const ultimoId =
        productos.length > 0
            ? productos[productos.length - 1].id
            : "--";

    return (
        <>
            <TopBar title="Gestión de Productos" />

            <div className="p-8 space-y-8">

                <StatsCards
                    totalProductos={productos.length}
                    ultimoId={ultimoId}
                    apiStatus={apiStatus}
                />

                <div className="flex flex-col md:flex-row justify-between items-center gap-4">

                    <SearchBar
                        value={buscar}
                        onChange={(e) => setBuscar(e.target.value)}
                    />

                    <Button
                        text="Nuevo Producto"
                        icon={<FaPlus />}
                        variant="primary"
                        onClick={abrirNuevoProducto}
                    />

                </div>

                {loading ? (
                    <div className="bg-white rounded-xl shadow-md p-10 text-center text-slate-500">
                        Cargando productos...
                    </div>
                ) : (
                    <ProductTable
                        products={productosFiltrados}
                        onEdit={editarProducto}
                        onDelete={eliminarProductoHandler}
                    />
                )}

            </div>
            <ProductModal
                isOpen={isModalOpen}
                onClose={cerrarModal}
                onSave={
                    productoSeleccionado
                        ? actualizarProductoHandler
                        : guardarProducto
                }
                product={productoSeleccionado}
            />
        </>
    );
}

export default Productos;