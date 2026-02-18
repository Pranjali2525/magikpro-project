import Layout from "@/layouts/Layout";
import ProtectedRoute from "@/components/ProtectedRoute";

function BrandsContent() {
    return (
        <Layout>
            <h1 className="text-2xl font-semibold">Brands</h1>
        </Layout>
    );
}

export default function BrandsPage() {
  return (
    <ProtectedRoute>
      <BrandsContent />
    </ProtectedRoute>
  );
}