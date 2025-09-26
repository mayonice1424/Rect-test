import { useState, useEffect } from "react";
import DataTable from "react-data-table-component";

const ListOrder = () => {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(false);

  const fetchOrdersFromLocalStorage = () => {
    const savedOrders = JSON.parse(localStorage.getItem("data") || "[]");
    setData(savedOrders);
  };

  useEffect(() => {
    fetchOrdersFromLocalStorage();
  }, []);

  const handleQuantityChange = (index: number, operation: string) => {
    const updatedData = [...data];
    const item = updatedData[index];

    if (operation === "add") {
      item.unit += 1;
    } else if (operation === "subtract") {
      if (item.unit === 1) {
        if (
          window.confirm(`Apakah kamu ingin menghapus dari ${item.productName} list?`)
        ) {
          updatedData.splice(index, 1);
          localStorage.setItem("data", JSON.stringify(updatedData));
          fetchOrdersFromLocalStorage();
          return;
        }
      } else if (item.unit > 0) {
        item.unit -= 1;
      }
    }

    item.totalPrice = item.unit * item.price;
    setData(updatedData);
    localStorage.setItem("data", JSON.stringify(updatedData));
  };

  const columns: any[] = [
    {
      name: "Product Id",
      selector: (row: any) => row.selectedProduct,
      sortable: true,
    },
      {
      name: "Product Name",
      selector: (row: any) => row.productName,
      sortable: true,
    },
    {
      name: "Price",
      selector: (row: any) => row.price,
      sortable: true,
      cell: (row: any) =>
        new Intl.NumberFormat("id-ID", {
          style: "currency",
          currency: "IDR",
        }).format(row.price),
    },
    {
      name: "Quantity",
      selector: (row: any, index: number) => (
        <div className="flex items-center justify-between">
          <button
            className="bg-red-500 text-white p-2"
            onClick={() => handleQuantityChange(index, "subtract")}
            disabled={row.unit === 0}
          >
            -
          </button>
          <span>{row.unit}</span>
          <button
            className="bg-blue-500 text-white p-2"
            onClick={() => handleQuantityChange(index, "add")}
          >
            +
          </button>
        </div>
      ),
      sortable: false,
    },
    {
      name: "Subtotal",
      selector: (row: any) => row.totalPrice,
      sortable: true,
      cell: (row: any) =>
        new Intl.NumberFormat("id-ID", {
          style: "currency",
          currency: "IDR",
        }).format(row.totalPrice),
    },
  ];

  return (
    <div className="App">
      {loading ? (
        <p>Loading...</p>
      ) : (
        <DataTable
          columns={columns}
          data={data}
          pagination
          highlightOnHover
          striped
        />
      )}
    </div>
  );
};

export default ListOrder;
