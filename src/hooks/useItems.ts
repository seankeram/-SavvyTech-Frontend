import { useCallback, useState } from "react";
import type { Item, ItemFormData } from "../types/item";

export const useItems = () => {
  const [items, setItems] = useState<Item[]>([]);

  const createItem = useCallback((formData: ItemFormData) => {
    const newItem: Item = {
      id: crypto.randomUUID(),
      title: formData.title,
      subtitle: formData.subtitle,
      dateCreated: new Date().toISOString(),
    };
    setItems((prev) => [...prev, newItem]);
    return newItem;
  }, []);

  const updateItem = useCallback((id: string, formData: ItemFormData) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, title: formData.title, subtitle: formData.subtitle }
          : item
      )
    );
  }, []);

  const deleteItem = useCallback((id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  }, []);

  return {
    items,
    createItem,
    updateItem,
    deleteItem,
  };
};
