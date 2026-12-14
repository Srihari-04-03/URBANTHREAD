import { useState } from 'react';
import useFetch from '../hooks/useFetch';
import Status from '../components/Status';
import { Container, Row, Col, Form, InputGroup } from 'react-bootstrap';
import ProductCard from '../components/ProductCard';
import { FaSearch } from 'react-icons/fa';

const Products = () => {
    const { data: products = [], loading, error } = useFetch('https://fakestoreapi.com/products');
    const [searchTerm, setSearchTerm] = useState('');
    const [categoryFilter, setCategoryFilter] = useState('');
    const [sortOrder, setSortOrder] = useState('');

    const categories = [...new Set(products.map(p => p.category))];
    const filteredProducts = products.filter(p =>
        (!categoryFilter || p.category === categoryFilter) &&
        p.title.toLowerCase().includes(searchTerm.trim().toLowerCase()));
    // filter() returns a copy, so sorting never changes the original list
    if (sortOrder === 'low-high') filteredProducts.sort((a, b) => a.price - b.price);
    if (sortOrder === 'high-low') filteredProducts.sort((a, b) => b.price - a.price);

    return (
        <Container className="my-5">
            <h2 className="mb-4 text-center">Our Products</h2>

            {/* Filters */}
            <div className="bg-white p-3 rounded shadow-sm mb-4">
                <Row className="g-3">
                    <Col md={4}>
                        <InputGroup>
                            <InputGroup.Text><FaSearch /></InputGroup.Text>
                            <Form.Control
                                placeholder="Search products..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </InputGroup>
                    </Col>
                    <Col md={4}>
                        <Form.Select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)}>
                            <option value="">All Categories</option>
                            {categories.map(cat => (
                                <option key={cat} value={cat}>{cat.charAt(0).toUpperCase() + cat.slice(1)}</option>
                            ))}
                        </Form.Select>
                    </Col>
                    <Col md={4}>
                        <Form.Select value={sortOrder} onChange={(e) => setSortOrder(e.target.value)}>
                            <option value="">Sort By</option>
                            <option value="low-high">Price: Low to High</option>
                            <option value="high-low">Price: High to Low</option>
                        </Form.Select>
                    </Col>
                </Row>
            </div>

            {/* Grid */}
            <Status loading={loading} error={error} />
            <Row>
                {loading || error ? null : filteredProducts.length > 0 ? (
                    filteredProducts.map(product => (
                        <Col key={product.id} md={3} sm={6} xs={12} className="mb-4">
                            <ProductCard product={product} />
                        </Col>
                    ))
                ) : (
                    <Col className="text-center py-5">
                        <h4>No products found</h4>
                    </Col>
                )}
            </Row>
        </Container>
    );
};

export default Products;
