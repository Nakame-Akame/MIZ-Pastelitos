import ProductCard from "../components/ProductCard";
import ProductSkeleton from "../components/ProductSkeleton";
import { useProducts } from "../hooks/useProducts";
import type { Product } from "../types/product";

interface HomeProps {
  onAddToCart: (product: Product) => void;
}

export default function Home({ onAddToCart }: HomeProps) {
  const { data: products = [], isLoading, isError } = useProducts();

  return (
    <main>
      <section className="hero">
        <div className="hero-content">
          <span className="hero-tag">
            Hecho con cariño, para compartir
          </span>

          <h1>
            El sabor que <strong>te encanta</strong>
          </h1>

          <p>
            Descubre nuestros deliciosos productos
            y disfruta el sabor de MIZ Pastelitos.
          </p>

          <a href="#productos" className="hero-button">
            Ver productos
          </a>
        </div>
      </section>

      <section id="productos" className="products-section">
        <div className="section-heading">
          <h2>Nuestros productos</h2>
          <p>
            Explora todos nuestros productos y encuentra tu favorito.
          </p>
        </div>

        <div className="products-grid">
          {isError ? (
            <p role="alert">No se pudo cargar el catálogo. Inténtalo de nuevo más tarde.</p>
          ) : isLoading
            ? Array.from({ length: 8 }, (_, item) => <ProductSkeleton key={item} />)
            : products.map((product) => (
                <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />
              ))}
        </div>
      </section>

      <section className="about-section">
        <div>
          <span>MIZ Pastelitos</span>

          <h2>
            Un sabor para cada momento
          </h2>

          <p>
            Estamos preparando una experiencia sencilla
            para que puedas conocer nuestros productos,
            realizar tus pedidos y disfrutar de MIZ
            Pastelitos.
          </p>
        </div>
      </section>
    </main>
  );
}