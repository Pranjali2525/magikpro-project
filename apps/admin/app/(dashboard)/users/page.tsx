import Layout from "@/layouts/Layout";
import ProtectedRoute from "@/components/ProtectedRoute";

function UsersContent() {
    return (
        <Layout>
            <h1 className="text-2xl font-semibold">Users</h1>
        </Layout>
    );
}


export default function UsersPage() {
  return (
    <ProtectedRoute>
      <UsersContent />
    </ProtectedRoute>
  );
}