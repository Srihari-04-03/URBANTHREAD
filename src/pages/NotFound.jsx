import { Link } from 'react-router-dom';

const NotFound = () => (
  <div className="text-center py-5">
    <h2>Page not found</h2>
    <Link to="/">Go to home</Link>
  </div>
);

export default NotFound;
