import React from 'react';
import { Link } from 'react-router-dom';
import { categories } from '../../data/categories';
import {
  Wheat,
  Sprout,
  FlaskConical,
  Leaf,
  ShieldAlert,
  TreePine,
  Milk,
} from 'lucide-react';

const iconMap: Record<string, React.ReactNode> = {
  Wheat: <Wheat className="w-6 h-6 text-amber-600" />,
  Sprout: <Sprout className="w-6 h-6 text-leaf" />,
  FlaskConical: <FlaskConical className="w-6 h-6 text-blue-600" />,
  Leaf: <Leaf className="w-6 h-6 text-emerald-600" />,
  ShieldAlert: <ShieldAlert className="w-6 h-6 text-rose-600" />,
  TreePine: <TreePine className="w-6 h-6 text-green-700" />,
  Milk: <Milk className="w-6 h-6 text-sky-600" />,
};

export const CategoryTiles: React.FC = () => {
  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl sm:text-2xl font-heading font-bold text-ink dark:text-dark-text">
            Explore Agriculture Categories
          </h2>
          <p className="text-xs text-ink-muted dark:text-dark-textMuted mt-0.5">
            Directly sourced farm crops, certified seeds, organic bio-inputs & plant saplings
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-3 sm:gap-4">
        {categories.map((category) => (
          <Link
            key={category.id}
            to={`/category/${category.id}`}
            className="group bg-white dark:bg-dark-card border border-mist dark:border-dark-border rounded-card p-3.5 sm:p-4 text-center card-hover hover:border-leaf/50 dark:hover:border-leaf/50 shadow-soft-sm flex flex-col items-center justify-between transition-all"
          >
            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-mist-light dark:bg-dark-cardElevated flex items-center justify-center mb-2 group-hover:scale-110 transition-transform duration-200">
              {iconMap[category.iconName] || <Sprout className="w-6 h-6 text-leaf" />}
            </div>

            <div>
              <h3 className="font-heading font-semibold text-xs sm:text-sm text-ink dark:text-dark-text group-hover:text-forest dark:group-hover:text-leaf transition-colors line-clamp-1">
                {category.name}
              </h3>
              <p className="text-[11px] text-ink-light dark:text-dark-textMuted mt-0.5">
                {category.itemCount}+ Products
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};
