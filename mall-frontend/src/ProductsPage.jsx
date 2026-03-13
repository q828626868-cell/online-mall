import { useEffect, useState } from "react";

function ProductsPage({ addToCart }) {

  const [products, setProducts] = useState([]);

  const loadProducts = () => {
    fetch("http://localhost:8080/products")
      .then(res => res.json())
      .then(data => setProducts(data));
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const deleteProduct = async (id) => {
    await fetch(`http://localhost:8080/products/${id}`, {
      method: "DELETE"
    });

    loadProducts();
  };

  return (

    <div>

      <h2>商品列表</h2>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(3, 1fr)",
        gap: "20px"
      }}>

        {products.map(p => (

          <div key={p.id} style={{
            border: "1px solid #ddd",
            borderRadius: "12px",
            padding: "15px",
            boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
          }}>

            {p.imageUrl && (
              <img
                src={p.imageUrl}
                alt={p.name}
                style={{
                  width: "100%",
                  height: "180px",
                  objectFit: "cover",
                  borderRadius: "10px"
                }}
              />
            )}

            <h3>{p.name}</h3>

            <p style={{ color: "#666" }}>{p.description}</p>

            <h4 style={{ color: "#e63946" }}>
              ${p.price}
            </h4>

            <button
              style={{
                padding: "8px 12px",
                borderRadius: "6px",
                border: "none",
                background: "#2a9d8f",
                color: "white",
                cursor: "pointer"
              }}
              onClick={() => addToCart(p)}
            >
              加入購物車
            </button>

            <button
              style={{ marginLeft: "10px", color: "red" }}
              onClick={() => deleteProduct(p.id)}
            >
              刪除商品
            </button>

          </div>

        ))}

      </div>

    </div>
  );
}

export default ProductsPage;