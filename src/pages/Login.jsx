import { useState } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Container, Form, Button, Alert, InputGroup } from 'react-bootstrap';
import { FaEye, FaEyeSlash } from 'react-icons/fa';

const Login = () => {
  const { user, login, register } = useAuth();
  const { state } = useLocation();
  const [isNew, setIsNew] = useState(false);
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  if (user) return <Navigate to={state?.from || '/account'} replace />;

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { name, email, password } = Object.fromEntries(new FormData(e.target));
    try {
      await (isNew ? register(name, email, password) : login(email, password));
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <Container className="my-5" style={{ maxWidth: 420 }}>
      <h2 className="mb-4">{isNew ? 'Create account' : 'Log in'}</h2>
      {error && <Alert variant="warning">{error}</Alert>}
      <Form onSubmit={handleSubmit}>
        {isNew && <Form.Control className="mb-3" name="name" placeholder="Full name" aria-label="Full name" required />}
        <Form.Control className="mb-3" name="email" type="email" placeholder="Email" aria-label="Email" required />
        <InputGroup className="mb-3">
  <Form.Control name="password" type={showPassword ? 'text' : 'password'} minLength={6} placeholder="Password (6+ characters)" aria-label="Password" required />
  <Button type="button" variant="outline-secondary" aria-label={showPassword ? 'Hide password' : 'Show password'} onClick={() => setShowPassword(!showPassword)}>
    {showPassword ? <FaEyeSlash /> : <FaEye />}
  </Button>
</InputGroup>
        <Button type="submit" className="w-100">{isNew ? 'Create account' : 'Log in'}</Button>
      </Form>
      <Button variant="link" className="mt-3 p-0" onClick={() => { setIsNew(!isNew); setError(''); }}>
        {isNew ? 'I already have an account' : 'New here? Create an account'}
      </Button>
      <p className="text-muted small mt-3">Demo login. Do not use a real password.</p>
    </Container>
  );
};

export default Login;
