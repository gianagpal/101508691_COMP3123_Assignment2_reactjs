import React, { useEffect, useState } from 'react';
import {
  Container,
  Card,
  Row,
  Col,
  Spinner,
  Alert,
  Button
} from 'react-bootstrap';
import { useParams, useNavigate } from 'react-router-dom';
import client from '../api/client';

export default function EmployeeDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [emp, setEmp] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const apiBase = process.env.REACT_APP_API_BASE_URL || '';
  const backendBase = apiBase.replace('/api/v1', '');

  useEffect(() => {
    const loadEmployee = async () => {
      try {
        setLoading(true);
        const res = await client.get(`/emp/employees/${id}`);
        setEmp(res.data);
      } catch (err) {
        const msg = err.response?.data?.message || 'Failed to load employee';
        setError(msg);
      } finally {
        setLoading(false);
      }
    };

    loadEmployee();
  }, [id]);

  if (loading) {
    return (
      <Container className="mt-4 text-center">
        <Spinner animation="border" />
      </Container>
    );
  }

  if (error) {
    return (
      <Container className="mt-4">
        <Alert variant="danger">{error}</Alert>
        <Button variant="secondary" onClick={() => navigate('/employees')}>
          Back
        </Button>
      </Container>
    );
  }

  if (!emp) {
    return (
      <Container className="mt-4">
        <Alert variant="warning">Employee not found</Alert>
        <Button variant="secondary" onClick={() => navigate('/employees')}>
          Back
        </Button>
      </Container>
    );
  }

  const imageUrl = emp.profile_picture
    ? `${backendBase}${emp.profile_picture}`
    : null;

  return (
    <Container className="mt-4">
      <Card>
        <Card.Body>
          <Row>
            <Col md={4} className="text-center mb-3">
              {imageUrl ? (
                <img
                  src={imageUrl}
                  alt={`${emp.first_name} ${emp.last_name}`}
                  style={{
                    width: 160,
                    height: 160,
                    objectFit: 'cover',
                    borderRadius: '50%',
                    border: '2px solid #007bff'
                  }}
                />
              ) : (
                <div
                  style={{
                    width: 160,
                    height: 160,
                    borderRadius: '50%',
                    border: '2px dashed #ccc',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto'
                  }}
                >
                  <span>No Image</span>
                </div>
              )}
            </Col>
            <Col md={8}>
              <h4>
                {emp.first_name} {emp.last_name}
              </h4>
              <p>
                <strong>Email:</strong> {emp.email}
              </p>
              <p>
                <strong>Position:</strong> {emp.position}
              </p>
              <p>
                <strong>Department:</strong> {emp.department}
              </p>
              <p>
                <strong>Salary:</strong> {emp.salary}
              </p>
              <p>
                <strong>Date of Joining:</strong>{' '}
                {emp.date_of_joining
                  ? new Date(emp.date_of_joining).toLocaleDateString()
                  : 'N/A'}
              </p>

              <div className="mt-3">
                <Button
                  variant="secondary"
                  className="me-2"
                  onClick={() => navigate('/employees')}
                >
                  Back to List
                </Button>
                <Button
                  variant="primary"
                  onClick={() => navigate(`/employees/${emp.employee_id}/edit`)}
                >
                  Edit
                </Button>
              </div>
            </Col>
          </Row>
        </Card.Body>
      </Card>
    </Container>
  );
}
