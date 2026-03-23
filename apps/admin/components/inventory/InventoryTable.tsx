import { Pencil, Trash2, PackagePlus, ImageOff, Box, Tag, AlertTriangle, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function InventoryTable({
  items,
  onEdit,
  onDelete,
  onStock
}: any) {

  const getStatus = (stock: number) => {
    if (stock === 0)
      return { text: "Out of Stock", cls: "bg-red-50 text-red-700 border-red-200 dark:bg-red-900/20 dark:text-red-400 dark:border-red-800", icon: AlertTriangle };
    if (stock < 10)
      return { text: "Low Stock", cls: "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-900/20 dark:text-amber-400 dark:border-amber-800", icon: AlertTriangle };
    return { text: "In Stock", cls: "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-900/20 dark:text-emerald-400 dark:border-emerald-800", icon: CheckCircle2 };
  };

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
      <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-slate-200 dark:divide-slate-800">

        {/* HEADER */}
        <thead className="bg-slate-50/80 dark:bg-slate-800/80 backdrop-blur-sm sticky top-0 z-10">
          <tr>
            <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider w-[35%]">Product</th>
            <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider w-[15%]">Brand</th>
            <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider w-[15%]">Price</th>
            <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider w-[10%]">Stock</th>
            <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider w-[15%]">Status</th>
            <th scope="col" className="px-6 py-4 text-center text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider w-[10%]">Actions</th>
          </tr>
        </thead>

        {/* BODY */}
        <tbody className="bg-white dark:bg-slate-900 divide-y divide-slate-100 dark:divide-slate-800">
          <AnimatePresence>
          {items.map((item: any, index: number) => {
            const status = getStatus(item.stock);
            const StatusIcon = status.icon;

            return (
              <motion.tr 
                key={item._id} 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="hover:bg-slate-50/80 dark:hover:bg-slate-800/50 transition-colors group"
              >

                {/* PRODUCT */}
                <td className="px-6 py-4 align-middle">
                  <div className="flex gap-3 items-center">

                    <div className="w-14 h-14 bg-slate-100 dark:bg-slate-800 rounded-xl overflow-hidden shrink-0 border border-slate-200 dark:border-slate-700 relative">
                      {item.image && (
                        <img
                          src={item.image}
                          className="w-full h-full object-cover"
                          alt={item.name}
                        />
                      )}
                      {!item.image && (
                        <div className="w-full h-full flex items-center justify-center text-slate-400">
                          <ImageOff className="w-6 h-6" />
                        </div>
                      )}
                    </div>

                    <div className="flex flex-col">
                      <p className="font-bold text-slate-900 dark:text-white line-clamp-1" title={item.name}>{item.name}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-1 mb-1" title={item.description}>
                        {item.description}
                      </p>
                      <div className="flex items-center gap-1.5">
                        <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-medium bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700 font-mono">
                          SKU: {item.sku}
                        </span>
                      </div>
                    </div>

                  </div>
                </td>

                {/* BRAND */}
                <td className="px-6 py-4 align-middle">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-[10px] font-bold text-blue-600 dark:text-blue-400 shrink-0">
                      {item.brand?.name?.charAt(0) || "B"}
                    </div>
                    <span className="text-sm font-medium text-slate-700 dark:text-slate-300">{item.brand?.name || "-"}</span>
                  </div>
                </td>

                {/* PRICE */}
                <td className="px-6 py-4 align-middle">
                  <div className="flex flex-col">
                  <p className="text-slate-900 dark:text-white font-bold">
                    ₹{item.price}
                  </p>

                  {item.gst !== undefined && (
                    <p className="text-[10px] text-slate-500 dark:text-slate-400 flex items-center gap-1">
                      <Tag className="w-3 h-3" />
                      +{item.gst}% GST
                      <span className="text-slate-400">•</span>
                      <span className="font-medium text-slate-700 dark:text-slate-300">₹
                      {(
                        item.price +
                        (item.price * item.gst) / 100
                      ).toFixed(0)}
                      </span>
                    </p>
                  )}
                  </div>
                </td>
                {/* STOCK */}
                <td className="px-6 py-4 align-middle">
                  <div className="flex items-center gap-1.5 text-sm font-medium text-slate-700 dark:text-slate-300">
                    <Box className="w-4 h-4 text-slate-400" />
                    {item.stock}
                  </div>
                </td>


                {/* STATUS */}
                <td className="px-6 py-4 align-middle">
                  <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border ${status.cls}`}>
                    {StatusIcon && <StatusIcon className="w-3 h-3 mr-1.5" />}
                    {status.text}
                  </span>
                </td>

                {/* ACTIONS */}
                <td className="px-6 py-4 align-middle text-center">
                  <div className="flex justify-center gap-1">
                    <button
                      onClick={() => onEdit(item)}
                      className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 rounded-lg transition-colors"
                      title="Edit Item"
                    >
                      <Pencil className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => onStock(item)}
                      className="p-2 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-900/20 rounded-lg transition-colors"
                      title="Adjust Stock"
                    >
                      <PackagePlus className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => onDelete(item._id)}
                      className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                      title="Delete Item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>

              </motion.tr>
            );
          })}
          </AnimatePresence>
        </tbody>

      </table>
    </div>
    </div>
  );
}