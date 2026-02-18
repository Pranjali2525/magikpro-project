import Navbar from "../components/Navbar";
import { getBrand } from "../lib/getBrand";


export default async function HomePage() {
  const { brand, displayBrand } = await getBrand();
  return (
    <div>
      <Navbar />
      <section className="p-10 text-center">
        <h1 className="text-4xl font-bold" style={{ color: 'var(--primary)' }}>
          Welcome to {displayBrand} Website
        </h1>
        <p className="mt-4 text-lg" style={{ color: 'var(--secondary)' }}>
          Current brand: {brand}
        </p>
      </section>
    </div>
  );
}