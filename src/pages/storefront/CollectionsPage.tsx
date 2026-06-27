import { Link } from 'react-router-dom';
import { collections } from '@/data/products';
import { ArrowRight } from 'lucide-react';

export function CollectionsPage() {
  return (
    <div className="pt-28 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-brand-950">Collections</h1>
          <p className="text-brand-500 mt-3 max-w-xl mx-auto">
            Explore our curated edits — each collection tells a story through carefully selected pieces.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {collections.map((col, i) => (
            <Link
              key={col.id}
              to={`/products?collection=${col.slug}`}
              className="group relative overflow-hidden rounded-xl aspect-[16/10] animate-fade-in"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <img
                src={col.image}
                alt={col.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                {col.season && (
                  <p className="text-white/60 text-xs tracking-widest uppercase mb-2">{col.season}</p>
                )}
                <h2 className="text-white text-2xl sm:text-3xl font-display font-semibold">{col.name}</h2>
                <p className="text-white/80 text-sm mt-1.5">{col.description}</p>
                <div className="flex items-center justify-between mt-4">
                  <span className="text-white/60 text-sm">{col.productCount} pieces</span>
                  <span className="inline-flex items-center gap-1.5 text-white text-sm font-medium group-hover:gap-2.5 transition-all">
                    Explore Collection <ArrowRight size={14} />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
