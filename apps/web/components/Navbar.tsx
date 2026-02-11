export default function Navbar() {
    return (
        <nav className="flex justify-between p-4 border-b">
            <div className="font-bold">Brand Logo</div>
            <div className="flex gap-4">
                <a href="/">Home</a>
                <a href="/products">Products</a>
                <a href="/blogs">Blogs</a>
                <a href="/contact">Contact</a>
            </div>
        </nav>
    );
}