import { FaEdit, FaTrash } from "react-icons/fa";
import Button from "./Button";

function ProductTable({
  products = [],
  onEdit,
  onDelete,
}) {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden">

      <div className="overflow-x-auto">

        <table className="w-full">

          <thead className="bg-slate-100">
            <tr className="text-left text-slate-700">
              <th className="px-6 py-4">ID</th>
              <th className="px-6 py-4">Nombre</th>
              <th className="px-6 py-4">Precio</th>
              <th className="px-6 py-4">Categoría</th>
              <th className="px-6 py-4">Stock</th>
              <th className="px-6 py-4 text-center">Acciones</th>
            </tr>
          </thead>

          <tbody>

            {products.length > 0 ? (
              products.map((product) => (
                <tr
                  key={product.id}
                  className="border-b hover:bg-slate-50 transition"
                >
                  <td className="px-6 py-4 text-xs">
                    {product.id}
                  </td>

                  <td className="px-6 py-4 font-medium">
                    {product.name}
                  </td>

                  <td className="px-6 py-4">
                    ${product.data?.price ?? "N/A"}
                  </td>

                  <td className="px-6 py-4">
                    {product.data?.category ?? "N/A"}
                  </td>

                  <td className="px-6 py-4">
                    {product.data?.stock ?? "N/A"}
                  </td>

                  <td className="px-6 py-4">
                    <div className="flex justify-center gap-2">

                      <Button
                        text="Editar"
                        icon={<FaEdit />}
                        variant="warning"
                        onClick={() => onEdit(product)}
                      />

                      <Button
                        text="Eliminar"
                        icon={<FaTrash />}
                        variant="danger"
                        onClick={() => onDelete(product)}
                      />

                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={6}
                  className="text-center py-10 text-slate-500"
                >
                  No hay productos registrados.
                </td>
              </tr>
            )}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default ProductTable;