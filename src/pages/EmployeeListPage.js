import React, { useEffect, useState } from 'react';
import {
  Container,
  Button,
  Spinner,
  Alert,
  Row,
  Col,
  Form
} from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import client from '../api/client';
import EmployeeTable from '../components/EmployeeTable';

export default function EmployeeListPage() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filters, setFilters] = useState({ department: '', position: '' });

  const navigate = useNavigate();

  const loadEmployees = async () => {
  try {
    setLoading(true);
    setError('');

    const params = {};
    if (filters.department) params.department = filters.department;
    if (filters.position) params.position = filters.position;

    const url = Object.keys(params).length
      ? '/emp/employees/search'  
      : '/emp/employees';
    const res = await client.get(url, { params });
    setEmployees(res.data);
  } catch (err) {
    const msg = err.response?.data?.message || 'Failed to load employees';
    setError(msg);
  } finally {
    setLoading(false);
  }
};

  useEffect(() => {
    loadEmployees();
  }, []);

  const handleFilterChange = (e) => {
    setFilters((prev) => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSearch = (e) => {
    e.preventDefault();
    loadEmployees();
  };

  const handleClear = () => {
  setFilters({ department: '', position: '' });
  loadEmployees();
};

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this employee?')) return;
    try {
      await client.delete('/emp/employees', { params: { eid: id } });
      loadEmployees();
    } catch (err) {
      alert('Delete failed');
    }
  };

  const handleView = (id) => {
    navigate(`/employees/${id}`);
  };

  const handleEdit = (id) => {
    navigate(`/employees/${id}/edit`);
  };

  return (
    <Container className="mt-3">
      <Row className="mb-3">
        <Col>
          <h3>Employees</h3>
        </Col>
        <Col className="text-end">
          <Button onClick={() => navigate('/employees/new')}>
            Add Employee
          </Button>
        </Col>
      </Row>

      <Form onSubmit={handleSearch} className="mb-3">
        <Row>
          <Col md={4}>
            <Form.Control
              placeholder="Filter by department"
              name="department"
              value={filters.department}
              onChange={handleFilterChange}
            />
          </Col>
          <Col md={4}>
            <Form.Control
              placeholder="Filter by position"
              name="position"
              value={filters.position}
              onChange={handleFilterChange}
            />
          </Col>
          <Col md={4}>
            <Button type="submit">Search</Button>
            <Button variant="secondary" type="button" onClick={handleClear}>
                Clear
            </Button>
          </Col>
        </Row>
      </Form>

      {loading && <Spinner animation="border" />}
      {error && <Alert variant="danger">{error}</Alert>}

      {!loading && !error && (
        <EmployeeTable
          employees={employees}
          onView={handleView}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      )}
    </Container>
  );
}
