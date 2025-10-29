import { useCallback, useState } from "react";
import type { Item, ItemFormData } from "../types/item";

export const useModal = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<Item | null>(null);

  const openCreateModal = useCallback(() => {
    setEditingItem(null);
    setIsOpen(true);
  }, []);

  const openEditModal = useCallback((item: Item) => {
    setEditingItem(item);
    setIsOpen(true);
  }, []);

  const closeModal = useCallback(() => {
    setIsOpen(false);
    setEditingItem(null);
  }, []);

  const getInitialFormData = useCallback((): ItemFormData => {
    if (editingItem) {
      return {
        title: editingItem.title,
        subtitle: editingItem.subtitle,
      };
    }
    return {
      title: "",
      subtitle: "",
    };
  }, [editingItem]);

  return {
    isOpen,
    editingItem,
    openCreateModal,
    openEditModal,
    closeModal,
    getInitialFormData,
  };
};
