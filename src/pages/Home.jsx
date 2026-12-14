import { Container, Row, Col, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import useFetch from '../hooks/useFetch';
import Status from '../components/Status';
import ProductCard from '../components/ProductCard';

const Home = () => {
    const { data: featuredProducts = [], loading, error } = useFetch('https://fakestoreapi.com/products?limit=4');

    return (
        <div>
            {/* Hero Section */}
            <div className="hero-section">
                <div className="hero-overlay"></div>
                <div className="hero-content">
                    <h1 className="hero-title">URBANTHREAD</h1>
                    <p className="hero-subtitle">Elevate Your Style. Redefine Your World.</p>
                    <Button as={Link} to="/products" className="btn-cta">
                        Shop Collection
                    </Button>
                </div>
            </div>

            {/* Featured Products */}
            <Container>
                <h2 className="text-center mb-4">Featured Products</h2>
                <Status loading={loading} error={error} />
                <Row>
                    {featuredProducts.map(product => (
                        <Col key={product.id} md={3} sm={6} xs={12} className="mb-4">
                            <ProductCard product={product} />
                        </Col>
                    ))}
                </Row>
            </Container>
        </div>
    );
};

export default Home;
