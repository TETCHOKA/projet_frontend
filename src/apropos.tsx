import React, { useState } from "react";
import { Container, Row, Col, Button, Card } from "react-bootstrap";
import 'bootstrap/dist/css/bootstrap.min.css';

const Apropos = () => {
  const [activeTab, setActiveTab] = useState("mission");

  const renderContent = () => {
    switch (activeTab) {
      case "mission":
        return (
          <div>
            <h5 className="fw-bold mb-4">Notre mission</h5>
            <Card style={{ backgroundColor: "#009EE2", color: "white" }} className="p-4 border-0">
              <h6 className="fw-bold">Garantir des soins de qualité dans des délais adaptés à leurs besoins de santé</h6>
              <p className="mt-4 fw-semibold">Nos 4 combats :</p>
              <Row className="text-center text-white fw-bold">
                <Col>1<br /><span className="fw-normal">Favoriser l’accès aux soins pour tous</span></Col>
                <Col>2<br /><span className="fw-normal">Réduire le renoncement aux soins</span></Col>
                <Col>3<br /><span className="fw-normal">Garantir la prise en charge rapide</span></Col>
                <Col>4<br /><span className="fw-normal">Préserver la prévention et le suivi</span></Col>
              </Row>
            </Card>
          </div>
        );

      case "engagements":
        return (
          <div>
            <h5 className="fw-bold mb-4">Nos engagements : fondements de confiance et de qualité</h5>
            <div className="d-flex gap-2 mb-3 flex-wrap">
              <Button variant="light" className="border border-primary text-primary px-3 py-1 rounded-0">
                Qualité médical
              </Button>
              <Button variant="light" className="border border-primary text-primary px-3 py-1 rounded-0">
                Sécurité des données
              </Button>
              <Button variant="light" className="border border-primary text-primary px-3 py-1 rounded-0">
                Santé physique et mentale
              </Button>
            </div>
            <p style={{ maxWidth: "600px" }}>
              Nous défendons l’usage d’une téléconsultation de qualité, professionnelle et médicale.<br />
              Nos médecins sont tous inscrits à l’Ordre et formés à la téléconsultation.<br />
              Les données sont protégées et hébergées en France. Nous garantissons une prise en charge globale de la santé.
            </p>
            <div>
              <img src="https://via.placeholder.com/250x180" alt="illustration" />
            </div>
          </div>
        );

      case "chiffres":
        return (
          <div>
            <h5 className="fw-bold mb-4">Nos indicateurs d’impacts</h5>
            <Row className="text-center">
              <Col md={4}>
                <Card className="p-3 border-0">
                  <h5 className="fw-bold text-success">+ 7 millions</h5>
                  <p className="mb-0">de téléconsultations</p>
                </Card>
              </Col>
              <Col md={4}>
                <Card className="p-3 border-0">
                  <h5 className="fw-bold text-success">+ 2 millions</h5>
                  <p className="mb-0">de patients soignés</p>
                </Card>
              </Col>
              <Col md={4}>
                <Card className="p-3 border-0">
                  <h5 className="fw-bold text-success">100%</h5>
                  <p className="mb-0">des données hébergées en France</p>
                </Card>
              </Col>
            </Row>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <Container className="my-5">
      {/* Header */}
      <Row className="mb-5">
        <Col md={7}>
          <h6 className="fw-bold">A PROPOS</h6>
          <p style={{ fontSize: "15px" }}>
            <a href="#" className="text-primary fw-bold text-decoration-none">MediTrack</a> facilite l’accès aux soins en connectant patients et médecins.
            Notre plateforme permet d’obtenir une téléconsultation en toute confiance, dans la journée, 7j/7 où que vous soyez.
          </p>
        </Col>
        <Col md={5}>
          <img src="https://via.placeholder.com/400x200" alt="téléconsultation" className="img-fluid" />
        </Col>
      </Row>

      {/* Main layout */}
      <Row>
        {/* Sidebar */}
        <Col md={3}>
          <div className="d-flex flex-column gap-3">
            <button
              onClick={() => setActiveTab("mission")}
              className={`btn text-start fw-semibold ${
                activeTab === "mission" ? "text-primary" : "text-dark"
              } border-0 p-0`}
            >
              Notre mission
            </button>
            <button
              onClick={() => setActiveTab("engagements")}
              className={`btn text-start fw-semibold ${
                activeTab === "engagements" ? "text-primary" : "text-dark"
              } border-0 p-0`}
            >
              Nos engagements
            </button>
            <button
              onClick={() => setActiveTab("chiffres")}
              className={`btn text-start fw-semibold ${
                activeTab === "chiffres" ? "text-primary" : "text-dark"
              } border-0 p-0`}
            >
              Chiffres clés
            </button>
          </div>
        </Col>

        {/* Content */}
        <Col md={9}>{renderContent()}</Col>
      </Row>
    </Container>
  );
};

export default Apropos;
