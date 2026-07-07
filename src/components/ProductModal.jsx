import { useEffect, useState } from "react";
import Button from "./Button";

function ProductModal({
  isOpen,
  onClose,
  onSave,
  product = null,
}) {
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    category: "",
    stock: "",
  });

  useEffect(() => {
    if (product) {
      setFormData({
        name: product.name || "",
        price: product.data?.price || "",
        category: product.data?.category || "",
        stock: product.data?.stock || "",
      });
    } else {
      setFormData({
        name: "",
        price: "",
        category: "",
        stock: "",
      });
    }
  }, [product, isOpen]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const payload = {
      name: formData.name,
      data: {
        price: Number(formData.price),
        category: formData.category,
        stock: Number(formData.stock),
      },
    };

    onSave(payload);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">

      <div className="bg-white rounded-xl shadow-xl w-full max-w-lg p-6">

        <h2 className="text-2xl font-bold text-slate-800 mb-6">
          {product ? "Editar Producto" : "Nuevo Producto"}
        </h2>

        <form
          onSubmit={handleSubmit}
          className="space-y-4"
        >
          <div>
            <label className="block mb-2 font-medium">
              Nombre
            </label>

            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
              required
            />
          </div>

          <div>
            <label className="block mb-2 font-medium">
              Precio
            </label>

            <input
              type="number"
              name="price"
              value={formData.price}
              onChange={handleChange}
              className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
              required
            />
          </div>

          <div>
            <label className="block mb-2 font-medium">
              Categoría
            </label>

            <input
              type="text"
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
              required
            />
          </div>

          <div>
            <label className="block mb-2 font-medium">
              Stock
            </label>

            <input
              type="number"
              name="stock"
              value={formData.stock}
              onChange={handleChange}
              className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
              required
            />
          </div>

          <div className="flex justify-end gap-3 pt-4">

            <Button
              text="Cancelar"
              variant="secondary"
              onClick={onClose}
            />

            <Button
              type="submit"
              text={product ? "Actualizar" : "Guardar"}
              variant="success"
            />

          </div>

        </form>

      </div>

    </div>
  );
}

export default ProductModal;