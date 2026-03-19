import { Pencil, Trash2, PackagePlus } from "lucide-react";

export default function InventoryTable({
  items,
  onEdit,
  onDelete,
  onStock
}: any) {

  const getStatus = (stock: number) => {
    if (stock === 0)
      return { text: "Out of Stock", cls: "bg-red-100 text-red-600" };
    if (stock < 10)
      return { text: "Low Stock", cls: "bg-yellow-100 text-yellow-700" };
    return { text: "In Stock", cls: "bg-green-100 text-green-700" };
  };

  return (
    <div className="bg-white rounded-xl border shadow overflow-hidden">
      <table className="w-full text-sm table-fixed">

        {/* HEADER */}
        <thead className="bg-gray-50 text-xs uppercase text-gray-600">
          <tr>
            <th className="p-4 text-left w-[35%]">Product</th>
            <th className="text-left w-[15%]">Brand</th>
            <th className="text-left w-[15%]">Price</th>
            <th className="text-left w-[10%]">Stock</th>
            <th className="text-left w-[15%]">Status</th>
            <th className="text-left w-[10%]">GST</th>
            <th className="text-center w-[10%]">Actions</th>
          </tr>
        </thead>

        {/* BODY */}
        <tbody>
          {items.map((item: any) => {
            const status = getStatus(item.stock);

            return (
              <tr key={item._id} className="border-t hover:bg-gray-50">

                {/* PRODUCT */}
                <td className="p-4 align-middle">
                  <div className="flex gap-3 items-center">

                    <div className="w-12 h-12 bg-gray-100 rounded-lg overflow-hidden shrink-0">
                      {item.image && (
                        <img
                          src={item.image}
                          className="w-full h-full object-cover"
                        />
                      )}
                    </div>

                    <div className="flex flex-col">
                      <p className="font-medium">{item.name}</p>
                      <p className="text-xs text-gray-500 line-clamp-1">
                        {item.description}
                      </p>
                      <p className="text-xs text-gray-400">
                        SKU: {item.sku}
                      </p>
                    </div>

                  </div>
                </td>

                {/* BRAND */}
                <td className="text-blue-600 align-middle">
                  {item.brand?.name || "-"}
                </td>

                {/* PRICE */}
                <td className="align-middle">
                  <p className="text-green-600 font-semibold">
                    ₹{item.price}
                  </p>

                  {item.gst > 0 && (
                    <p className="text-xs text-gray-500">
                      +{item.gst}% GST = ₹
                      {(
                        item.price +
                        (item.price * item.gst) / 100
                      ).toFixed(0)}
                    </p>
                  )}
                </td>
                {/* STOCK */}
                <td className="align-middle">
                  {item.stock}
                </td>


                {/* STATUS */}
                <td className="align-middle">
                  <span className={`px-2 py-1 text-xs rounded ${status.cls}`}>
                    {status.text}
                  </span>
                </td>
                <td className="align-middle">
                  {item.gst !== undefined && item.gst !== null
                    ? `${item.gst}%`
                    : "-"}
                </td>

                {/* ACTIONS */}
                <td className="align-middle text-center">
                  <div className="flex justify-center gap-3">
                    <Pencil
                      size={16}
                      onClick={() => onEdit(item)}
                      className="cursor-pointer text-blue-600"
                    />
                    <Trash2
                      size={16}
                      onClick={() => onDelete(item._id)}
                      className="cursor-pointer text-red-600"
                    />
                    <PackagePlus
                      size={16}
                      onClick={() => onStock(item)}
                      className="cursor-pointer text-green-600"
                    />
                  </div>
                </td>

              </tr>
            );
          })}
        </tbody>

      </table>
    </div>
  );
}