import React, { useState } from 'react';
import { Form, Button, Row, Col } from 'react-bootstrap';
import { EnvelopeAtFill, TelephoneFill } from 'react-bootstrap-icons';

const Contact = () => {
  const [formData, setFormData] = useState({
    nom: '',
    prenom: '',
    email: '',
    telephone: '',
    message: '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
  };

  return (
    <div className="container my-5" style={{ maxWidth: '800px' }}>
      <h3 style={{ color: '#009EE2' }} className="mb-4">Nous contactez</h3>

      <Form onSubmit={handleSubmit}>
        <Row className="align-items-center mb-3">
          <Col md={6} className="d-flex align-items-center mb-3 mb-md-0">
            <EnvelopeAtFill color="#009EE2" size={30} className="me-2" />
            <a
              href="mailto:tetchokapierre3@gmail.com"
              className="text-decoration-none"
              style={{ color: '#009EE2', fontSize: '16px' }}
            >
              tetchokapierre3@gmail.com
            </a>
          </Col>
          <Col md={6} className="d-flex align-items-center">
            <TelephoneFill color="#009EE2" size={30} className="me-2" />
            <span style={{ color: '#009EE2', fontSize: '16px' }}>
              (+237)650410191
            </span>
          </Col>
        </Row>

        <Row className="mb-3">
          <Col md={6}>
            <Form.Control
              type="text"
              placeholder="Nom"
              name="nom"
              value={formData.nom}
              onChange={handleChange}
              style={{ height: '50px' }}
            />
          </Col>
          <Col md={6}>
            <Form.Control
              type="text"
              placeholder="Prenom"
              name="prenom"
              value={formData.prenom}
              onChange={handleChange}
              style={{ height: '50px' }}
            />
          </Col>
        </Row>

        <Row className="mb-3">
          <Col md={6}>
            <Form.Control
              type="email"
              placeholder="Email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              style={{ height: '50px' }}
            />
          </Col>
          <Col md={6}>
            <Form.Control
              type="text"
              placeholder="Telephone"
              name="telephone"
              value={formData.telephone}
              onChange={handleChange}
              style={{ height: '50px' }}
            />
          </Col>
        </Row>

        <Form.Group className="mb-3">
          <Form.Control
            as="textarea"
            rows={4}
            placeholder="Message"
            name="message"
            value={formData.message}
            onChange={handleChange}
          />
        </Form.Group>

        <Button
          type="submit"
          style={{
            width: '100px',
            height: '40px',
            backgroundColor: '#009EE2',
            borderColor: '#009EE2'
          }}
        >
          Envoyer
        </Button>
      </Form>
    </div>
  );
};

export default Contact;
