import { Injectable, signal, computed } from '@angular/core';
import { ProductCategory } from '../../features/products/models/product-category.model';
import { Product } from '../../features/products/models/product.model';

@Injectable({
  providedIn: 'root'
})
export class ProductsList {
  // Categories
  readonly categories = signal<ProductCategory[]>([
    { id: 'kebabs', name: 'Kebabs' },
    { id: 'pizzas', name: 'Pizzas' },
    { id: 'burgers', name: 'Burgers' },
    { id: 'salads', name: 'Salads' },
    { id: 'drinks', name: 'Drinks' }
  ]);

  // Products
  readonly products = signal<Product[]>([
    // Kebabs
    {
      id: 'kebab-1',
      name: 'Classic Kebab',
      description: 'Grilled beef and lamb, fresh veggies, garlic sauce, wrapped in pita.',
      price: 8.99,
  image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=600&q=80',
      category: { id: 'kebabs', name: 'Kebabs' }
    },
    {
      id: 'kebab-2',
      name: 'Chicken Kebab',
      description: 'Juicy grilled chicken, pickled veggies, spicy sauce, pita bread.',
      price: 9.49,
  image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=600&q=80',
      category: { id: 'kebabs', name: 'Kebabs' }
    },
    // Pizzas
    {
      id: 'pizza-1',
      name: 'Margherita Pizza',
      description: 'Classic pizza with tomato sauce, mozzarella, and basil.',
      price: 11.99,
  image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=600&q=80',
      category: { id: 'pizzas', name: 'Pizzas' }
    },
    {
      id: 'pizza-2',
      name: 'Pepperoni Pizza',
      description: 'Spicy pepperoni, mozzarella, tomato sauce, crispy crust.',
      price: 13.49,
  image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80',
      category: { id: 'pizzas', name: 'Pizzas' }
    },
    // Burgers
    {
      id: 'burger-1',
      name: 'Cheeseburger',
      description: 'Beef patty, cheddar cheese, lettuce, tomato, pickles, brioche bun.',
      price: 10.99,
  image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=600&q=80',
      category: { id: 'burgers', name: 'Burgers' }
    },
    {
      id: 'burger-2',
      name: 'Veggie Burger',
      description: 'Grilled veggie patty, lettuce, tomato, vegan mayo, whole wheat bun.',
      price: 9.99,
      image: 'https://images.unsplash.com/photo-1519864600265-abb23847ef2c?auto=format&fit=crop&w=600&q=80', // Updated to a veggie burger image
      category: { id: 'burgers', name: 'Burgers' }
    },
    // Salads
    {
      id: 'salad-1',
      name: 'Greek Salad',
      description: 'Fresh tomatoes, cucumber, olives, feta cheese, olive oil.',
      price: 7.49,
      image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=600&q=80', // Updated to a Greek salad image
      category: { id: 'salads', name: 'Salads' }
    },
    {
      id: 'salad-2',
      name: 'Caesar Salad',
      description: 'Romaine, grilled chicken, parmesan, croutons, Caesar dressing.',
      price: 8.99,
      image: 'https://images.unsplash.com/photo-1502741338009-cac2772e18bc?auto=format&fit=crop&w=600&q=80', // Updated to a Caesar salad image
      category: { id: 'salads', name: 'Salads' }
    },
    // Drinks
    {
      id: 'drink-1',
      name: 'Coca-Cola',
      description: 'Chilled classic Coca-Cola can.',
      price: 2.49,
      image: 'https://images.unsplash.com/photo-1510626176961-4b57d4fbad04?auto=format&fit=crop&w=600&q=80',
      category: { id: 'drinks', name: 'Drinks' }
    },
    {
      id: 'drink-2',
      name: 'Orange Juice',
      description: 'Freshly squeezed orange juice.',
      price: 3.49,
      image: 'https://images.unsplash.com/photo-1464306076886-debca5e8a6b0?auto=format&fit=crop&w=600&q=80', // Updated to an orange juice image
      category: { id: 'drinks', name: 'Drinks' }
    }
  ]);

  // Computed selectors for convenience
  readonly allCategories = computed(() => this.categories());
  readonly allProducts = computed(() => this.products());

  getProductsByCategory = (categoryId: string) => computed(() =>
    this.products().filter(p => p.category.id === categoryId)
  );
}
