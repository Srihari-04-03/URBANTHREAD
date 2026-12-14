import { Alert, Spinner } from 'react-bootstrap';

const Status = ({ loading, error }) => {
  if (loading) return <div className="text-center py-5"><Spinner animation="border" /></div>;
  if (error) return <Alert variant="warning">Could not load products. Check your connection and refresh.</Alert>;
  return null;
};

export default Status;
