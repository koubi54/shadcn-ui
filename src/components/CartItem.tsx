import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Trash2, Plus, Minus } from 'lucide-react';
import { CartItem as CartItemType, useStore } from '@/lib/store';

interface CartItemProps {
  item: CartItemType;
}

export default function CartItem({ item }: CartItemProps) {
  const { updateQuantity, removeFromCart } = useStore();

  const handleQuantityChange = (newQuantity: number) => {
    if (newQuantity >= 1) {
      updateQuantity(item.book.id, newQuantity);
    }
  };

  const handleRemove = () => {
    removeFromCart(item.book.id);
  };

  return (
    <Card className="mb-4">
      <CardContent className="p-4">
        <div className="flex gap-4">
          <img
            src={item.book.cover}
            alt={item.book.title}
            className="w-20 h-28 object-cover rounded"
          />
          <div className="flex-1">
            <h3 className="font-semibold text-lg mb-1">{item.book.title}</h3>
            <p className="text-sm text-muted-foreground mb-2">by {item.book.author}</p>
            <p className="font-semibold text-lg text-primary mb-3">
              ${item.book.price.toFixed(2)}
            </p>
            
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleQuantityChange(item.quantity - 1)}
                  disabled={item.quantity <= 1}
                >
                  <Minus className="w-4 h-4" />
                </Button>
                <Input
                  type="number"
                  value={item.quantity}
                  onChange={(e) => handleQuantityChange(parseInt(e.target.value) || 1)}
                  className="w-16 text-center"
                  min="1"
                />
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleQuantityChange(item.quantity + 1)}
                >
                  <Plus className="w-4 h-4" />
                </Button>
              </div>
              
              <Button
                variant="destructive"
                size="sm"
                onClick={handleRemove}
              >
                <Trash2 className="w-4 h-4 mr-1" />
                Remove
              </Button>
            </div>
          </div>
          
          <div className="text-right">
            <p className="font-semibold text-lg">
              ${(item.book.price * item.quantity).toFixed(2)}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}