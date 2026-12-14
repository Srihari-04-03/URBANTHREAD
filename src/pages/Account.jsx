import { Navigate, Link } from 'react-router-dom';
import { Container, Card, Button } from 'react-bootstrap';
import { useAuth } from '../context/AuthContext';

const Account = () => {
  const { user, logout, getOrders } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  const orders = getOrders();

  return (
    <Container className="my-5" style={{ maxWidth: 640 }}>
      <h2>{user.name}</h2>
      <p className="text-muted">{user.email}</p>
      <Button variant="outline-primary" onClick={logout}>Log out</Button>
      <h4 className="mt-5 mb-3">My orders</h4>
      {orders.length === 0 && <p>No orders yet. <Link to="/products">Browse products</Link></p>}
      {orders.map((order) => (
        <Card key={order.id} className="mb-3">
          <Card.Body>
            <strong>{order.date}, ${order.total.toFixed(2)}</strong>
            <ul className="mb-0 mt-2">
              {order.items.map((item) => <li key={item.id}>{item.quantity} x {item.title}</li>)}
            </ul>
          </Card.Body>
        </Card>
      ))}
    </Container>
  );
};

export default Account;
