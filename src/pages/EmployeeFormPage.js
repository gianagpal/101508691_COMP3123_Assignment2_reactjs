import React, { useEffect, useState } from 'react';
import {
  Container,
  Row,
  Col,
  Form,
  Button,
  Card,
  Alert,
  Spinner
} from 'react-bootstrap';
import { useNavigate, useParams } from 'react-router-dom';
import client from '../api/client';

export default function EmployeeFormPage({ mode }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const isEdit = mode === 'edit';

  const [form, setForm] = useState({
    first_name: '',
    last_name: '',
    email: '',
    position: '',
    salary: '',
    date_of_joining: '',
    department: ''
  });

  const [file, setFile] = useState(null);
  const [existingImage, setExistingImage] = useState(null);

  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const [loadingEmployee, setLoadingEmployee] = useState(isEdit);

  const apiBase = process.env.REACT_APP_API_BASE_URL || '';
  const backendBase = apiBase.replace('/api/v1', '');

  useEffect(() => {
    const loadEmployee = async () => {
      try {
        setLoadingEmployee(true);
        const res = await client.get(`/emp/employees/${id}`);
        const emp = res.data;

        setForm({
          first_name: emp.first_name || '',
          last_name: emp.last_name || '',
          email: emp.email || '',
          position: emp.position || '',
          salary: emp.salary != null ? emp.salary.toString() : '',
          date_of_joining: emp.date_of_joining
            ? new Date(emp.date_of_joining).toISOString().slice(0, 10)
            : '',
          department: emp.department || ''
        });

        if (emp.profile_picture) {
          setExistingImage(`${backendBase}${emp.profile_picture}`);
        }
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load employee');
      } finally {
        setLoadingEmployee(false);
      }
    };

    if (isEdit && id) {
      loadEmployee();
    }
  }, [isEdit, id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFileChange = (e) => {
    const f = e.target.files?.[0];
    setFile(f || null);
  };

  const handleSubmit = async (e) => {
  e.preventDefault();
  setError('');

  if (Number(form.salary) <= 0) {
    setError('Salary must be a positive number.');
    return;
  }

  if (!form.email.includes('@')) {
    setError('Please enter a valid email.');
    return;
  }

    setSaving(true);

    try {
      const formData = new FormData();
      Object.entries(form).forEach(([key, value]) => {
        if (value !== '' && value !== null && value !== undefined) {
          formData.append(key, value);
        }
      });

      if (file) {
        formData.append('profile_picture', file);
      }

      if (isEdit) {
        await client.put(`/emp/employees/${id}`, formData, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
      } else {
        await client.post('/emp/employees', formData, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
      }

      navigate('/employees');
    } catch (err) {
      const msg = err.response?.data?.message || 'Save failed';
      setError(msg);
    } finally {
      setSaving(false);
    }
  };

  if (isEdit && loadingEmployee) {
    return (
      <Container className="mt-4 text-center">
        <Spinner animation="border" />
      </Container>
    );
  }

  return (
    <Container className="mt-4">
      <Row className="justify-content-md-center">
        <Col md={8}>
          <Card>
            <Card.Body>
              <Card.Title className="mb-4 text-center">
                {isEdit ? 'Edit Employee' : 'Add Employee'}
              </Card.Title>

              {error && <Alert variant="danger">{error}</Alert>}

              <Form onSubmit={handleSubmit}>
                <Row>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>First Name</Form.Label>
                      <Form.Control
                        type="text"
                        name="first_name"
                        value={form.first_name}
                        onChange={handleChange}
                        required
                      />
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Last Name</Form.Label>
                      <Form.Control
                        type="text"
                        name="last_name"
                        value={form.last_name}
                        onChange={handleChange}
                        required
                      />
                    </Form.Group>
                  </Col>
                </Row>

                <Form.Group className="mb-3">
                  <Form.Label>Email</Form.Label>
                  <Form.Control
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>

                <Row>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Position</Form.Label>
                      <Form.Control
                        type="text"
                        name="position"
                        value={form.position}
                        onChange={handleChange}
                        required
                      />
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Department</Form.Label>
                      <Form.Control
                        type="text"
                        name="department"
                        value={form.department}
                        onChange={handleChange}
                        required
                      />
                    </Form.Group>
                  </Col>
                </Row>

                <Row>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Salary</Form.Label>
                      <Form.Control
                        type="number"
                        name="salary"
                        value={form.salary}
                        onChange={handleChange}
                        required
                      />
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Date of Joining</Form.Label>
                      <Form.Control
                        type="date"
                        name="date_of_joining"
                        value={form.date_of_joining}
                        onChange={handleChange}
                        required
                      />
                    </Form.Group>
                  </Col>
                </Row>

                <Form.Group className="mb-3">
                  <Form.Label>Profile Picture</Form.Label>
                  <Form.Control type="file" onChange={handleFileChange} />
                  {existingImage && !file && (
                    <div className="mt-2">
                      <small>Current picture:</small>
                      <br />
                      <img
                        src={existingImage}
                        alt="Profile"
                        style={{
                          width: 120,
                          height: 120,
                          objectFit: 'cover',
                          borderRadius: '50%',
                          border: '1px solid #ccc'
                        }}
                      />
                    </div>
                  )}
                </Form.Group>

                <div className="d-grid gap-2 mt-3">
                  <Button variant="primary" type="submit" disabled={saving}>
                    {saving
                      ? isEdit
                        ? 'Updating...'
                        : 'Creating...'
                      : isEdit
                      ? 'Update Employee'
                      : 'Create Employee'}
                  </Button>
                  <Button
                    variant="secondary"
                    type="button"
                    onClick={() => navigate('/employees')}
                  >
                    Cancel
                  </Button>
                </div>
              </Form>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}
