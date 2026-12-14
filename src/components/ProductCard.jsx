import { Card, Button, Badge } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { FaStar } from 'react-icons/fa';
import { toast } from 'react-toastify';

const ProductCard = ({ product }) => {
    const { addToCart } = useCart();

    const handleAddToCart = () => {
        addToCart(product);
        toast.success(`${product.title.substring(0, 20)}... added to cart!`);
    };

    return (
        <Card className="h-100 product-card">
            <div className="position-relative overflow-hidden text-center bg-white">
                <Card.Img
                    variant="top"
                    src={product.image}
                    style={{ height: '220px', objectFit: 'contain' }}
                />
                <Badge bg="info" className="position-absolute top-0 end-0 m-3 shadow-sm rounded-pill px-3">
                    {product.category}
                </Badge>
            </div>
            <Card.Body className="d-flex flex-column p-4">
                <Card.Title className="text-truncate mb-2" title={product.title} style={{ fontWeight: '600' }}>
                    <Link to={`/products/${product.id}`} className="text-dark text-decoration-none stretched-link">
                        {product.title}
                    </Link>
                </Card.Title>
                <div className="mb-3">
                    {[...Array(5)].map((_, i) => (
                        <FaStar key={i} size={14} color={i < Math.round(product.rating?.rate || 0) ? "#E67E22" : "#ECF0F1"} />
                    ))}
                    <span className="text-muted ms-2 small">({product.rating?.count})</span>
                </div>
                <div className="d-flex justify-content-between align-items-center mt-auto">
                    <span className="fs-4 fw-bold text-primary">${product.price}</span>
                    <Button variant="primary" size="sm" onClick={(e) => { e.preventDefault(); handleAddToCart(); }} style={{ zIndex: 2, position: 'relative' }}>
                        Add
                    </Button>
                </div>
            </Card.Body>
        </Card>
    );
};

export default ProductCard;
