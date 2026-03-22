export default function InventoryTabs({ brands, selectedBrand, onSelect }: any) {
  return (
    <div className="flex gap-6 border-b">
      {brands.map((b: any) => (
        <button
          key={b._id}
          onClick={() => onSelect(b._id)}
          className={`pb-2 text-sm font-medium ${
            selectedBrand === b._id
              ? "text-blue-600 border-b-2 border-blue-600"
              : "text-gray-500"
          }`}
        >
          {b.name}
        </button>
      ))}
    </div>
  );
}