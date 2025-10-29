import { ItemList } from "./components/ItemList";
import { ItemModal } from "./components/ItemModal";
import { useItems } from "./hooks/useItems";
import { useModal } from "./hooks/useModal";
import type { ItemFormData } from "./types/item";

function App() {
  const { items, createItem, updateItem, deleteItem } = useItems();
  const {
    isOpen,
    editingItem,
    openCreateModal,
    openEditModal,
    closeModal,
    getInitialFormData,
  } = useModal();

  const handleSubmit = (formData: ItemFormData) => {
    if (editingItem) {
      updateItem(editingItem.id, formData);
    } else {
      createItem(formData);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800">Items Manager</h1>
          <button
            onClick={openCreateModal}
            className="px-6 py-3 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors duration-200 font-medium shadow-md hover:shadow-lg"
          >
            Create New Item
          </button>
        </div>

        <ItemList items={items} onEdit={openEditModal} onDelete={deleteItem} />

        <ItemModal
          isOpen={isOpen}
          initialData={getInitialFormData()}
          onClose={closeModal}
          onSubmit={handleSubmit}
          mode={editingItem ? "edit" : "create"}
        />
      </div>
    </div>
  );
}

export default App;
