import Layout from "@/layouts/Layout";
import ProtectedRoute from "@/components/ProtectedRoute";

function LeadsContent() {
    return (
        <Layout>
            <h1 className="text-2xl font-semibold">Leads</h1>
        </Layout>
    );
}

export default function LeadsPage() {
  return (
    <ProtectedRoute>
      <LeadsContent />
    </ProtectedRoute>
  );
}