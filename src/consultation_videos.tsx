import React from "react";
import { Card, Button, Row, Col, Form, Container } from "react-bootstrap";
import { FaVideo } from "react-icons/fa";

const doctorsSansRDV = [
  { name: "Dr. Jeanne", specialty: "Médecine générale", image: "doctor1.jpg", button: "Consulter" },
  { name: "Dr. Ernest", specialty: "Médecine générale", image: "doctor2.jpg", button: "Consulter" },
  { name: "Dr. Claire", specialty: "Pédiatre", image: "doctor3.jpg", button: "Consulter" },
  { name: "Dr. Boka", specialty: "Neuro-chirurgien", image: "doctor4.jpg", button: "Consulter" },
];

const doctorsAvecRDV = [
  { name: "Dr. Gabrielle", specialty: "Pédiatre", image: "doctor5.jpg", button: "Voir le profil" },
  { name: "Dr. Bamba", specialty: "Dentiste", image: "doctor6.jpg", button: "Voir le profil" },
  { name: "Dr. Yambok", specialty: "Gynécologue", image: "doctor7.jpg", button: "Voir le profil" },
  { name: "Dr. Seko", specialty: "Généraliste", image: "doctor8.jpg", button: "Voir le profil" },
];


const DoctorCard = ({ name, specialty, image, button }) => (
  <Card className="mb-3 shadow-sm">
    <Card.Body>
      <Row className="align-items-center">
        <Col xs={2}>
          <img
            src={image}
            alt={name}
            className="img-fluid rounded-circle"
            style={{ width: 60, height: 60, objectFit: "cover" }}
          />
        </Col>
        <Col>
          <h6 className="mb-1">{name}</h6>
          <small className="text-muted">{specialty}</small>
        </Col>
        <Col xs="auto">
          <div
            className="d-flex flex-column align-items-center justify-content-center"
            style={{
              backgroundColor: "#D6F1FC",
              padding: "12px 16px",
              //borderRadius: "8px",
              minWidth: "200px",
            }}
          >
            <div
              style={{
                backgroundColor: "#009EE2",
                borderRadius: "50%",
                width: 36,
                height: 36,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <FaVideo color="white" size={16} />
            </div>
            <span
              className="mt-2"
              style={{ fontSize: "14px", fontWeight: 500, color: "#009EE2" }}
            >
              {button}
            </span>
          </div>
        </Col>
      </Row>
    </Card.Body>
  </Card>
);

const PraticienList = () => {
  return (
    <Container className="py-4">
      {/* Filtres */}
      <Row className="mb-4">
        <Col md={4}>
          <Form.Select>
            <option>Spécialité</option>
            <option>Médecine générale</option>
            <option>Pédiatrie</option>
          </Form.Select>
        </Col>
        <Col md={4}>
          <Form.Select>
            <option>Localisation</option>
            <option>Abidjan</option>
            <option>Yamoussoukro</option>
          </Form.Select>
        </Col>
      </Row>

      {/* Sans rendez-vous */}
      <h5 className="mb-2">Praticiens Disponibles Sans Rendez-vous</h5>
      <p className="text-muted">Téléconsultation immédiatement sans rendez-vous</p>
      {doctorsSansRDV.map((doc, idx) => (
        <DoctorCard key={idx} {...doc} />
      ))}

      {/* Avec rendez-vous */}
      <h5 className="mt-5 mb-2">Praticiens Disponibles Sur Rendez-vous</h5>
      <p className="text-muted">Choisissez un créneau selon votre disponibilité</p>
      {doctorsAvecRDV.map((doc, idx) => (
        <DoctorCard key={idx} {...doc} />
      ))}

      {/* Footer */}
      <p className="mt-4 text-muted">MedTrack  Téléconsultation</p>
    </Container>
  );
};

export default PraticienList;
