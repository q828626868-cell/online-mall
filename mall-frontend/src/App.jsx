import { Routes, Route, Link } from "react-router-dom";
import { useState } from "react"; // ✅ 一定要加
import ProductsPage from "./ProductsPage";
import CartPage from "./CartPage";
import AdminPage from "./AdminPage";

function App() {

  const [menuOpen, setMenuOpen] = useState(false);

  const addToCart = async (product) => {
    await fetch("http://localhost:8080/cart", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        productId: product.id,
        quantity: 1
      })
    });

    alert("已加入購物車");
  };

  return (
    <div>

      {/* 🔥 上方 bar */}
      <div style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "15px 30px",
        background: "#222",
        color: "white"
      }}>

        {/* 左：☰ */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          style={{ fontSize: "20px" }}
        >
          ☰
        </button>

        {/* 中：標題 */}
        <h2 style={{ margin: 0 }}>線上商城</h2>

        {/* 右：🛒 */}
        <Link to="/cart" style={{ color: "white", fontSize: "20px" }}>
          🛒
        </Link>
      </div>

      {/* 🔥 左側選單 */}
      {menuOpen && (
        <div style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "200px",
          height: "100%",
          background: "#333",
          color: "white",
          padding: "20px"
        }}>
          <h3>選單</h3>

          <Link to="/products" 
          style={{
              color: "white",
              textDecoration: "none"
              }}onClick={() => setMenuOpen(false)}>
            商品
          </Link>

          <br /><br />

          <Link to="/admin" 
                  style={{
            color: "white",
            textDecoration: "none"
  }}
          onClick={() => setMenuOpen(false)}>
            新增商品
          </Link>
        </div>
      )}

      {/* 🔥 內容 */}
      <div style={{ padding: "40px" }}>
        <Routes>

          {/* ✅ 這行很重要，避免空白頁 */}
          <Route
            path="/"
            element={<ProductsPage addToCart={addToCart} />}
          />

          <Route
            path="/products"
            element={<ProductsPage addToCart={addToCart} />}
          />

          <Route path="/cart" element={<CartPage />} />

          <Route path="/admin" element={<AdminPage />} />

        </Routes>
      </div>

    </div>
  );
}

export default App;