import { Routes, Route,Navigate } from "react-router-dom";
import Home from "./Home/home";
import Order from "./Order/order";
import Board from "./components/board/board";
import "./App.css";
import ListOrder from "./ListOrder/listOrder";

const App = () => {
  return (
    <>
      {/* <div className="h-screen w-full flex items-start justify-between bg-gray-100"> */}
      {/* <nav className="w-full flex bg-red-500">
          <div className="w-full flex  justify-around pb-10 bg-red-500">
            <div onClick={() => navigate("/")}>Home</div>
            <div onClick={() => navigate("/order")}>Add Order</div>
            <div onClick={() => navigate("/listorder")}>List Order</div>
          </div>
        </nav> */}
      <Routes>
        <Route path="/" element={<Board />}>
          <Route path="/home" element={<Home />} />
          <Route path="/" element={<Navigate to="/home" replace />} />
          <Route path="/order" element={<Order />} />
          <Route path="/listorder" element={<ListOrder />} />
        </Route>
      </Routes>
      {/* </div> */}
    </>
  );
};

export default App;
