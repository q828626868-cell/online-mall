import { useState } from "react";

function AdminPage() {

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [imageUrl, setImageUrl] = useState("");

  const addProduct = async () => {

    const product = {
      name: name,
      price: Number(price),
      description: description,
      imageUrl: imageUrl
    };

    await fetch("http://localhost:8080/products", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(product)
    });

    alert("商品新增成功");

    setName("");
    setPrice("");
    setDescription("");
    setImageUrl("");
  };

  return (

    <div>

      <h2>新增商品</h2>

      <input
        placeholder="商品名稱"
        value={name}
        onChange={e => setName(e.target.value)}
      />

      <br /><br />

      <input
        placeholder="價格"
        value={price}
        onChange={e => setPrice(e.target.value)}
      />

      <br /><br />

      <input
        placeholder="描述"
        value={description}
        onChange={e => setDescription(e.target.value)}
      />

      <br /><br />

      <input
        placeholder="圖片URL"
        value={imageUrl}
        onChange={e => setImageUrl(e.target.value)}
      />

      <br /><br />

      <button onClick={addProduct}>
        新增商品
      </button>

    </div>
  );
}

export default AdminPage;