import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface Book {
  id: string;
  title: string;
  author: string;
  price: number;
  cover: string;
  description: string;
  category: string;
  rating: number;
  reviews: Review[];
}

export interface Review {
  id: string;
  user: string;
  rating: number;
  comment: string;
  date: string;
}

export interface CartItem {
  book: Book;
  quantity: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
}

interface StoreState {
  books: Book[];
  cart: CartItem[];
  user: User | null;
  addToCart: (book: Book) => void;
  removeFromCart: (bookId: string) => void;
  updateQuantity: (bookId: string, quantity: number) => void;
  clearCart: () => void;
  login: (user: User) => void;
  logout: () => void;
  getCartTotal: () => number;
  getCartItemCount: () => number;
}

// Mock data
const mockBooks: Book[] = [
  {
    id: '1',
    title: 'The Digital Revolution',
    author: 'Sarah Johnson',
    price: 12.99,
    cover: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=300&h=400&fit=crop',
    description: 'A comprehensive guide to understanding how digital technology is reshaping our world. From artificial intelligence to blockchain, this book explores the key technologies driving the future.',
    category: 'Technology',
    rating: 4.5,
    reviews: [
      {
        id: '1',
        user: 'John Doe',
        rating: 5,
        comment: 'Excellent book! Very insightful and well-written.',
        date: '2024-01-15'
      },
      {
        id: '2',
        user: 'Jane Smith',
        rating: 4,
        comment: 'Great content, though some parts could be more detailed.',
        date: '2024-01-10'
      }
    ]
  },
  {
    id: '2',
    title: 'Mindful Living',
    author: 'Dr. Michael Chen',
    price: 9.99,
    cover: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=400&fit=crop',
    description: 'Discover the art of mindful living in our fast-paced world. This book provides practical techniques for reducing stress, improving focus, and finding inner peace.',
    category: 'Self-Help',
    rating: 4.8,
    reviews: [
      {
        id: '3',
        user: 'Emily Davis',
        rating: 5,
        comment: 'Life-changing book! Highly recommend to anyone feeling overwhelmed.',
        date: '2024-01-20'
      }
    ]
  },
  {
    id: '3',
    title: 'Space Odyssey 2050',
    author: 'Robert Clarke',
    price: 14.99,
    cover: 'https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?w=300&h=400&fit=crop',
    description: 'A thrilling science fiction adventure set in the year 2050. Follow humanity\'s journey as they explore the far reaches of space and encounter alien civilizations.',
    category: 'Science Fiction',
    rating: 4.3,
    reviews: [
      {
        id: '4',
        user: 'Alex Wilson',
        rating: 4,
        comment: 'Great sci-fi story with amazing world-building.',
        date: '2024-01-18'
      }
    ]
  },
  {
    id: '4',
    title: 'Cooking Mastery',
    author: 'Chef Maria Rodriguez',
    price: 11.99,
    cover: 'https://images.unsplash.com/photo-1466637574441-749b8f19452f?w=300&h=400&fit=crop',
    description: 'Master the art of cooking with this comprehensive guide. From basic techniques to advanced recipes, become a culinary expert in your own kitchen.',
    category: 'Cooking',
    rating: 4.6,
    reviews: []
  },
  {
    id: '5',
    title: 'Financial Freedom',
    author: 'David Thompson',
    price: 13.99,
    cover: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=300&h=400&fit=crop',
    description: 'Learn the secrets of building wealth and achieving financial independence. This practical guide covers investing, budgeting, and smart money management.',
    category: 'Finance',
    rating: 4.4,
    reviews: []
  },
  {
    id: '6',
    title: 'The Art of Photography',
    author: 'Lisa Anderson',
    price: 16.99,
    cover: 'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=300&h=400&fit=crop',
    description: 'Capture stunning photographs with this complete guide to photography. Learn composition, lighting, and post-processing techniques from a professional photographer.',
    category: 'Art',
    rating: 4.7,
    reviews: []
  }
];

export const useStore = create<StoreState>()(
  persist(
    (set, get) => ({
      books: mockBooks,
      cart: [],
      user: null,
      
      addToCart: (book: Book) => {
        const { cart } = get();
        const existingItem = cart.find(item => item.book.id === book.id);
        
        if (existingItem) {
          set({
            cart: cart.map(item =>
              item.book.id === book.id
                ? { ...item, quantity: item.quantity + 1 }
                : item
            )
          });
        } else {
          set({ cart: [...cart, { book, quantity: 1 }] });
        }
      },
      
      removeFromCart: (bookId: string) => {
        set({ cart: get().cart.filter(item => item.book.id !== bookId) });
      },
      
      updateQuantity: (bookId: string, quantity: number) => {
        if (quantity <= 0) {
          get().removeFromCart(bookId);
          return;
        }
        
        set({
          cart: get().cart.map(item =>
            item.book.id === bookId ? { ...item, quantity } : item
          )
        });
      },
      
      clearCart: () => set({ cart: [] }),
      
      login: (user: User) => set({ user }),
      
      logout: () => set({ user: null }),
      
      getCartTotal: () => {
        return get().cart.reduce((total, item) => total + (item.book.price * item.quantity), 0);
      },
      
      getCartItemCount: () => {
        return get().cart.reduce((total, item) => total + item.quantity, 0);
      }
    }),
    {
      name: 'ebook-store',
      partialize: (state) => ({ cart: state.cart, user: state.user })
    }
  )
);