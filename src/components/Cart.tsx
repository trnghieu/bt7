import React, { useState } from "react";
import { Button } from "./Button";
import { Card } from "./Card";
import { InputText } from "./InputText";

interface Item {
  id: number;
  name: string;
  quantity: number;
}

export const Cart: React.FC = () => {
  const [items, setItems] = useState<Item[]>([]);
  const [name, setName] = useState("");

  const addItem = () => {
    if (!name) return;
    setItems([...items, { id: Date.now(), name, quantity: 1 }]);
    setName("");
  };

  const removeItem = (id: number) => {
    setItems(items.filter((item) => item.id !== id));
  };

  const updateQuantity = (id: number, quantity: number) => {
    setItems(items.map(item => item.id === id ? { ...item, quantity } : item));
  };

  return (
    <div>
      <InputText label="Tên sản phẩm" value={name} onChange={(e) => setName(e.target.value)} />
      <Button onClick={addItem}>Thêm vào giỏ</Button>

      <div style={{ marginTop: "20px" }}>
        {items.map(item => (
          <Card key={item.id} title={item.name}>
            <InputText
              type="number"
              value={item.quantity}
              onChange={(e) => updateQuantity(item.id, Number(e.target.value))}
            />
            <Button onClick={() => removeItem(item.id)}>Xóa</Button>
          </Card>
        ))}
      </div>
    </div>
  );
};
