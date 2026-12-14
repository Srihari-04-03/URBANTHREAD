import { Link } from 'react-router-dom';
import { Navbar, Container, Nav, Badge } from 'react-bootstrap';
import { FaShoppingCart, FaUser } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const AppNavbar = () => {
    const { totalItems } = useCart();
    const { user } = useAuth();

    return (
        <Navbar collapseOnSelect expand="lg" className="fixed-top fabulous-navbar">
            <Container>
                <Navbar.Brand as={Link} to="/">
                    URBANTHREAD
                </Navbar.Brand>
                <Navbar.Toggle aria-controls="basic-navbar-nav" />
                <Navbar.Collapse id="basic-navbar-nav">
                    <Nav className="me-auto">
                        <Nav.Link as={Link} to="/" eventKey="home">Home</Nav.Link>
                        <Nav.Link as={Link} to="/products" eventKey="products">Products</Nav.Link>
                    </Nav>
                    <Nav className="ms-auto align-items-center">
                        <Nav.Link as={Link} to="/cart" eventKey="cart" aria-label="Cart" className="position-relative me-3">
                            <FaShoppingCart size={20} />
                            {totalItems > 0 && (
                                <Badge pill className="position-absolute top-0 start-100 translate-middle badge-cart">
                                    {totalItems}
                                </Badge>
                            )}
                        </Nav.Link>
                        <Nav.Link as={Link} to={user ? '/account' : '/login'} eventKey="account" className="d-flex align-items-center">
                            <FaUser size={18} className="me-1" /> {user ? user.name.split(' ')[0] : 'Login'}
                        </Nav.Link>
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
};

export default AppNavbar;
