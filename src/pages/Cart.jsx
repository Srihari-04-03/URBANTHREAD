import { Container, Row, Col, Card, Button, Image } from 'react-bootstrap';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';
import { FaTrash, FaArrowLeft, FaShoppingCart } from 'react-icons/fa';

const Cart = () => {
    const { cart, updateQuantity, removeFromCart, totalPrice } = useCart();

    if (cart.length === 0) {
        return (
            <Container className="text-center py-5">
                <div className="mb-4">
                    <FaArrowLeft /> <Link to="/products">Back to Shop</Link>
                </div>
                <FaShoppingCart size={64} className="text-muted" />
                <h2 className="mt-3">Your Cart is Empty</h2>
                <p className="text-muted">Looks like you haven't added anything to your cart yet.</p>
                <Button as={Link} to="/products" variant="primary">Start Shopping</Button>
            </Container>
        );
    }

    return (
        <Container className="my-5">
            <h2 className="mb-4">Shopping Cart ({cart.length} items)</h2>
            <Row>
                <Col lg={8}>
                    {cart.map(item => (
                        <Card key={item.id} className="mb-3 shadow-sm border-0">
                            <Card.Body>
                                <Row className="align-items-center">
                                    <Col md={2}>
                                        <Image src={item.image} fluid rounded style={{ height: '80px', objectFit: 'contain' }} />
                                    </Col>
                                    <Col md={4}>
                                        <h5 className="mb-1 text-truncate">{item.title}</h5>
                                        <p className="text-muted small mb-0">{item.category}</p>
                                    </Col>
                                    <Col md={3} className="d-flex align-items-center justify-content-between">
                                        <Button variant="outline-secondary" size="sm" onClick={() => updateQuantity(item.id, item.quantity - 1)} disabled={item.quantity <= 1}>-</Button>
                                        <span className="mx-2 fw-bold">{item.quantity}</span>
                                        <Button variant="outline-secondary" size="sm" onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</Button>
                                    </Col>
                                    <Col md={2} className="text-end fw-bold">
                                        ${(item.price * item.quantity).toFixed(2)}
                                    </Col>
                                    <Col md={1} className="text-end">
                                        <Button variant="link" className="text-danger p-0" aria-label="Remove item" onClick={() => removeFromCart(item.id)}>
                                            <FaTrash />
                                        </Button>
                                    </Col>
                                </Row>
                            </Card.Body>
                        </Card>
                    ))}
                </Col>
                <Col lg={4}>
                    <Card className="shadow-sm border-0">
                        <Card.Body>
                            <h4 className="mb-3">Order Summary</h4>
                            <div className="d-flex justify-content-between mb-2">
                                <span>Subtotal</span>
                                <span>${totalPrice.toFixed(2)}</span>
                            </div>
                            <div className="d-flex justify-content-between mb-2">
                                <span>Shipping</span>
                                <span className="text-success">Free</span>
                            </div>
                            <hr />
                            <div className="d-flex justify-content-between mb-4 fw-bold fs-5">
                                <span>Total</span>
                                <span>${totalPrice.toFixed(2)}</span>
                            </div>
                            <div className="d-grid">
                                <Button as={Link} to="/checkout" variant="primary" size="lg">Proceed to Checkout</Button>
                                <Button as={Link} to="/products" variant="outline-secondary" className="mt-2">Continue Shopping</Button>
                            </div>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
};

export default Cart;
