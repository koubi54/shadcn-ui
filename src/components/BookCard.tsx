import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Star, ShoppingCart } from 'lucide-react';
import { Book, useStore } from '@/lib/store';
import { useNavigate } from 'react-router-dom';

interface BookCardProps {
  book: Book;
  featured?: boolean;
}

export default function BookCard({ book, featured = false }: BookCardProps) {
  const navigate = useNavigate();
  const addToCart = useStore(state => state.addToCart);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(book);
  };

  const handleCardClick = () => {
    navigate(`/book/${book.id}`);
  };

  return (
    <Card 
      className={`cursor-pointer transition-all duration-300 hover:shadow-lg hover:scale-105 ${
        featured ? 'md:col-span-2 md:row-span-2' : ''
      }`}
      onClick={handleCardClick}
    >
      <CardContent className="p-0">
        <div className="relative">
          <img
            src={book.cover}
            alt={book.title}
            className={`w-full object-cover rounded-t-lg ${
              featured ? 'h-64 md:h-80' : 'h-48'
            }`}
          />
          <Badge className="absolute top-2 right-2 bg-primary">
            ${book.price}
          </Badge>
        </div>
        <div className="p-4">
          <h3 className={`font-semibold mb-1 line-clamp-2 ${
            featured ? 'text-xl' : 'text-lg'
          }`}>
            {book.title}
          </h3>
          <p className="text-sm text-muted-foreground mb-2">by {book.author}</p>
          <div className="flex items-center gap-1 mb-2">
            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            <span className="text-sm font-medium">{book.rating}</span>
            <span className="text-sm text-muted-foreground">
              ({book.reviews.length} reviews)
            </span>
          </div>
          <Badge variant="secondary" className="text-xs">
            {book.category}
          </Badge>
          {featured && (
            <p className="text-sm text-muted-foreground mt-2 line-clamp-3">
              {book.description}
            </p>
          )}
        </div>
      </CardContent>
      <CardFooter className="pt-0">
        <Button 
          onClick={handleAddToCart}
          className="w-full"
          size="sm"
        >
          <ShoppingCart className="w-4 h-4 mr-2" />
          Add to Cart
        </Button>
      </CardFooter>
    </Card>
  );
}