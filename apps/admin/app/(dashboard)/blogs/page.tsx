import Layout from "@/layouts/Layout";
import ProtectedRoute from "@/components/ProtectedRoute";


function BlogsContent() {
    return (
        <Layout>
            <h1 className="text-2xl font-semibold">Blogs</h1>
        </Layout>
    );
}

export default function BlogsPage() {
  return (
    <ProtectedRoute>
      <BlogsContent />
    </ProtectedRoute>
  );
}