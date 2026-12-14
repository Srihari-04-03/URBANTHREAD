import { useParams, Link } from 'react-router-dom';
import { useState } from 'react';
import useFetch from '../hooks/useFetch';
import Status from '../components/Status';
import { Container, Row, Col, Image, Button, Badge } from 'react-bootstrap';
import { useCart } from '../context/CartContext';
import { FaStar, FaShoppingCart, FaArrowLeft } from 'react-icons/fa';
import { toast } from 'react-toastify';

const ProductDetails = () => {
    const { id } = useParams();
    const { data: product, loading, error } = useFetch(`https://fakestoreapi.com/products/${id}`);
    const [quantity, setQuantity] = useState(1);
    const { addToCart } = useCart();

    const handleAddToCart = () => {
        addToCart(product, quantity);
        toast.success(`${quantity} x ${product.title} added to cart`);
    };

    if (loading || error) {
        return <Container className="py-5"><Status loading={loading} error={error} /></Container>;
    }

    if (!product) return <Container className="py-5">Product not found</Container>;

    return (
        <Container className="my-5">
            <Link to="/products" className="btn btn-outline-secondary mb-4"><FaArrowLeft /> Back to Products</Link>
            <Row>
                <Col md={6} className="text-center mb-4">
                    <Image src={product.image} fluid style={{ maxHeight: '500px', objectFit: 'contain' }} />
                </Col>
                <Col md={6}>
                    <div className="ps-md-4">
                        <Badge bg="info" className="mb-2">{product.category}</Badge>
                        <h1 className="fw-bold mb-3">{product.title}</h1>
                        <div className="d-flex align-items-center mb-3">
                            <div className="text-warning me-2">
                                {[...Array(5)].map((_, i) => (
                                    <FaStar key={i} color={i < Math.round(product.rating?.rate || 0) ? "#ffc107" : "#e4e5e9"} />
                                ))}
                            </div>
                            <span className="text-muted">({product.rating?.count} reviews)</span>
                        </div>
                        <h2 className="text-primary mb-4">${product.price}</h2>
                        <p className="lead mb-4">{product.description}</p>

                        <div className="d-flex align-items-center mb-4">
                            <span className="me-3 fw-bold">Quantity:</span>
                            <Button variant="outline-secondary" onClick={() => setQuantity(q => Math.max(1, q - 1))}>-</Button>
                            <span className="mx-3 fw-bold fs-5">{quantity}</span>
                            <Button variant="outline-secondary" onClick={() => setQuantity(q => q + 1)}>+</Button>
                        </div>

                        <div className="d-grid gap-2">
                            <Button variant="primary" size="lg" onClick={handleAddToCart}>
                                <FaShoppingCart className="me-2" /> Add to Cart
                            </Button>
                        </div>
                    </div>
                </Col>
            </Row>
        </Container>
    );
};

export default ProductDetails;
