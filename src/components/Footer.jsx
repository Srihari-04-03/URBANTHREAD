import { Link } from 'react-router-dom';
import { Container, Row, Col } from 'react-bootstrap';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

const Footer = () => {
    return (
        <footer className="footer-dark">
            <Container>
                <Row>
                    <Col md={4} className="mb-4">
                        <h3 className="fw-bold mb-3">URBANTHREAD</h3>
                        <p>Your one-stop destination for premium fashion and lifestyle products. We believe in quality, style, and sustainability.</p>
                    </Col>
                    <Col md={4} className="mb-4">
                        <h5>Explore</h5>
                        <ul>
                            <li><Link to="/">Home</Link></li>
                            <li><Link to="/products">Products</Link></li>
                            <li><Link to="/cart">Cart</Link></li>
                        </ul>
                    </Col>
                    <Col md={4} className="mb-4">
                        <h5>Developer</h5>
                        <div className="d-flex gap-3 fs-4">
                            <a href="https://github.com/Srihari-04-03" aria-label="GitHub" className="text-white"><FaGithub /></a>
                            <a href="https://linkedin.com/in/srihari-s-a1b10926b" aria-label="LinkedIn" className="text-white"><FaLinkedin /></a>
                        </div>
                    </Col>
                </Row>
                <div className="text-center mt-4 pt-4 border-top border-secondary">
                    <p className="mb-0">&copy; {new Date().getFullYear()} URBANTHREAD. All Rights Reserved.</p>
                </div>
            </Container>
        </footer>
    );
};

export default Footer;
