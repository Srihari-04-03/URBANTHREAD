import { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { Container, Form, Button } from 'react-bootstrap';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const Checkout = () => {
  const { cart, totalPrice, clearCart } = useCart();
  const { user, addOrder } = useAuth();
  const [placed, setPlaced] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    addOrder(cart, totalPrice);
    setPlaced(true);
    clearCart();
  };

  if (placed) {
    return (
      <Container className="text-center py-5">
        <h2>Order placed</h2>
        <p>This is a demo store, so no payment was taken.</p>
        <Button as={Link} to="/products">Continue shopping</Button>
      </Container>
    );
  }
  if (!user) return <Navigate to="/login" state={{ from: '/checkout' }} replace />;
  if (cart.length === 0) return <Navigate to="/cart" replace />;

  return (
    <Container className="my-5" style={{ maxWidth: 520 }}>
      <h2 className="mb-4">Checkout</h2>
      <Form onSubmit={handleSubmit}>
        <Form.Control className="mb-3" defaultValue={user.name} placeholder="Full name" aria-label="Full name" required />
        <Form.Control className="mb-3" type="email" defaultValue={user.email} placeholder="Email" aria-label="Email" required />
        <Form.Control className="mb-3" as="textarea" rows={3} placeholder="Delivery address" aria-label="Delivery address" required />
        <Button type="submit" className="w-100">Place order (${totalPrice.toFixed(2)})</Button>
      </Form>
    </Container>
  );
};

export default Checkout;
