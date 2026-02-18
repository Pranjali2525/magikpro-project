import Layout from "@/layouts/Layout";
import ProtectedRoute from "@/components/ProtectedRoute";

function OrdersContent() {
    return (
        <Layout>
            <h1 className="text-2xl font-semibold">Orders</h1>
        </Layout>
    );
}


export default function OrdersPage() {
  return (
    <ProtectedRoute>
      <OrdersContent />
    </ProtectedRoute>
  );
}