import { Routes, Route, Link } from "react-router-dom";
import ProductsPage from "./ProductsPage";
import CartPage from "./CartPage";
import AdminPage from "./AdminPage";

function App() {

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

    <div style={{ padding: "40px" }}>

      <h1>線上商城</h1>

      <nav style={{ marginBottom: "30px", fontSize: "18px" }}>

        <Link to="/products">商品</Link>

        {" | "}

        <Link to="/cart">購物車</Link>

        {" | "}

        <Link to="/admin">新增商品</Link>

      </nav>

      <Routes>

        <Route
          path="/products"
          element={<ProductsPage addToCart={addToCart} />}
        />

        <Route
          path="/cart"
          element={<CartPage />}
        />

        <Route
          path="/admin"
          element={<AdminPage />}
        />

      </Routes>

    </div>
  );
}

export default App;