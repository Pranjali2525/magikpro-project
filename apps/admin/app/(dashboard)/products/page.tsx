import Layout from "@/layouts/Layout";
import ProtectedRoute from "@/components/ProtectedRoute";

function ProductsContent() {
    return (
        <Layout>
            <h1 className="text-2xl font-semibold">Products</h1>
        </Layout>
    );
}

export default function ProductsPage() {
  return (
    <ProtectedRoute>
      <ProductsContent />
    </ProtectedRoute>
  );
}