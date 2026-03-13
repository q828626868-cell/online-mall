import { useEffect, useState } from "react";

function CartPage() {

  const [cart, setCart] = useState([]);

  const loadCart = () => {
    fetch("http://localhost:8080/cart")
      .then(res => res.json())
      .then(data => setCart(data));
  };

  useEffect(() => {
    loadCart();
  }, []);

  const changeQuantity = async (productId, quantity) => {
    if (quantity < 1) return;
    await fetch(`http://localhost:8080/cart/${productId}?quantity=${quantity}`, {
      method: "PUT"
    });
    loadCart();
  };

  const deleteItem = async (productId) => {
    await fetch(`http://localhost:8080/cart/${productId}`, {
      method: "DELETE"
    });
    loadCart();
  };

  const checkout = async () => {
    const res = await fetch("http://localhost:8080/payment/checkout", {
      method: "POST"
    });
    const data = await res.json();
    window.location.href = data.url;
  };

  const totalPrice = cart.reduce((sum, item) => {
    return sum + item.price * item.quantity;
  }, 0);

  return (
    <div style={{ marginTop: "40px" }}>
      <h2>購物車</h2>

      {cart.map(item => (
        <div key={item.productId} style={{
          border: "1px solid #ddd",
          padding: "15px",
          marginBottom: "10px"
        }}>

          <h4>{item.name}</h4>
          <p>價格: ${item.price}</p>

          <div>
            <button onClick={() =>
              changeQuantity(item.productId, item.quantity - 1)
            }>
              -
            </button>

            <span style={{ margin: "0 10px" }}>
              {item.quantity}
            </span>

            <button onClick={() =>
              changeQuantity(item.productId, item.quantity + 1)
            }>
              +
            </button>

            <button
              style={{ marginLeft: "20px", color: "red" }}
              onClick={() => deleteItem(item.productId)}
            >
              刪除
            </button>
          </div>

        </div>
      ))}

      <h3>總價: ${totalPrice}</h3>

      <button
        style={{
          marginTop: "20px",
          padding: "10px 20px",
          background: "#e63946",
          color: "white",
          border: "none",
          borderRadius: "6px"
        }}
        onClick={checkout}
      >
        結帳
      </button>

    </div>
  );
}

export default CartPage;