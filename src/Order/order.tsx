import React, { useState, useEffect } from "react";
import axios from "axios";

const Order = () => {
  const [products, setProducts] = useState<any[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<string>("");
  const [productName, setProductName] = useState<string>(""); 
  const [price, setPrice] = useState<number>(0);
  const [unit, setUnit] = useState<number>(1);
  const [totalPrice, setTotalPrice] = useState<number>(0);
  const token: string =
    "eyJhbGciOiJIUzI1NiJ9.eyJlbWFpbCI6ImZyaXlhbmRyYWlsaGFtMTRAZ21haWwuY29tIiwidHlwZSI6ImZyb250ZW5kIiwiaWF0IjoxNzU3NDAxODAwLCJleHAiOjE3NTc0MTA4MDB9.wxM6Z4-k-S8Xq88zNEEjCmPPefoPb6ar7IO8iH_CSJw";

  const fetchProducts = async () => {
    try {
      const response = await axios.get(
        "https://recruitment-spe.vercel.app/api/v1/products",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      const initializedData = response.data.map((item: any) => ({
        ...item,
        quantity: 0, 
        subtotal: 0, 
      }));
      setProducts(initializedData);
    } catch (error) {
      console.error("Error fetching products:", error);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleProductChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const productId = e.target.value;
    setSelectedProduct(productId);

    const selected = products.find((product: any) => product.id === productId);
    if (selected) {
      setProductName(selected.name); // Set the product name
      setPrice(selected.price);
      calculateTotal(selected.price, unit);
    }
  };

  const handleUnitChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const unitValue = Number(e.target.value);
    setUnit(unitValue);
    calculateTotal(price, unitValue);
  };

  const calculateTotal = (price: number, unit: number) => {
    setTotalPrice(price * unit);
  };

  const saveToLocalStorage = () => {
    const orderData = {
      selectedProduct, 
      productName,    
      price,
      unit,
      totalPrice,
    };

    const existingOrders = JSON.parse(localStorage.getItem("data") || "[]");
    existingOrders.push(orderData);
    localStorage.setItem("data", JSON.stringify(existingOrders));

    alert("Order saved to localStorage");
  };

  return (
    <div className="max-w-xl mx-auto p-6 bg-white shadow-lg rounded-lg mt-10">
      <h1 className="text-2xl font-semibold text-center text-gray-700 mb-6">Order Form</h1>
      <form className="space-y-6">
        <div className="flex flex-col">
          <label htmlFor="product" className="text-gray-600 mb-2">Product:</label>
          <select
            id="product"
            value={selectedProduct}
            onChange={handleProductChange}
            required
            className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Select a product</option>
            {products.map((product: any) => (
              <option key={product.id} value={product.id}>
                {product.name}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col">
          <label htmlFor="price" className="text-gray-600 mb-2">Price:</label>
          <input
            type="number"
            id="price"
            value={price}
            disabled
            readOnly
            className="p-3 border border-gray-300 rounded-lg bg-gray-100 cursor-not-allowed"
          />
        </div>

        <div className="flex flex-col">
          <label htmlFor="unit" className="text-gray-600 mb-2">Unit:</label>
          <input
            type="number"
            id="unit"
            value={unit}
            onChange={handleUnitChange}
            min={1}
            required
            className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="flex flex-col">
          <label htmlFor="total" className="text-gray-600 mb-2">Total Price:</label>
          <input
            type="number"
            id="total"
            value={totalPrice}
            disabled
            readOnly
            className="p-3 border border-gray-300 rounded-lg bg-gray-100 cursor-not-allowed"
          />
        </div>

        <div className="text-center">
          <button
            type="button"
            onClick={saveToLocalStorage}
            className="w-full p-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            Place Order
          </button>
        </div>
      </form>
    </div>
  );
};

export default Order;
