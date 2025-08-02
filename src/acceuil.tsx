//import 'bootstrap/dist/css/bootstrap.min.css'

import BarreRecherche from "./composants/barre_recherche";
import MediTrackFooter from "./composants/footer";
import Navbar from "./composants/navbar";
import Navbar1 from "./composants/navbaracceuil";
import { useNavigate } from 'react-router-dom';

const images = {
  url1: 'src/images/freepik__upload__81596-removebg-preview.png',
  url2: 'src/images/marcie-removebg-preview.png',
  url3: 'src/images/rendez-removebg-preview.png',
  url4: 'src/images/tele-removebg-preview.png',
  url5: 'src/images/freepik__upload__81596-removebg-preview.png',
  url6: 'src/images/medicament-removebg-preview.png',
  url7: 'src/images/freepik__upload__81596-removebg-preview.png',
  url8: 'src/images/freepik__upload__81596-removebg-preview.png',
}

function Accueil() {

  const navigate = useNavigate();
  return (
    <>
      {/* Section héro avec fond bleu */}
      <div style={{ backgroundColor: '#009EE2' }}>
        <Navbar1 />
        <div className="container py-5">
          <div className="text-center pt-4 pb-3">
            <p style={{ fontSize: 48, fontWeight: 'bold', color: 'white', lineHeight: '1.2' }}>
              Consultez en toute<br /> confiance un médecin<br />en ligne aujourd'hui
            </p>
          </div>
          <BarreRecherche />
        </div>
      </div>

      {/* Section des cartes de services */}
      <div className="container" style={{ marginTop: '-30px' }}>
        <div className="row">
          {/* Carte téléconsultation */}
          <div className="col-md-4 mb-4">
            <div className="card shadow h-100 border-0">
              <div className="card-body p-4 text-center">
                <img src={images.url4} alt="Téléconsultation" className="mb-2" style={{ height: '80px' }} />
                <h5 className="card-title fw-bold mb-3">Téléconsultez avec un médecin sans rendez-vous</h5>
                <button className="btn btn-outline-primary rounded-pill px-4" onClick={() => navigate('/inscription')}>Téléconsultez</button>
              </div>
            </div>
          </div>

          {/* Carte médicaments */}
          <div className="col-md-4 mb-4">
            <div className="card shadow h-100 border-0">
              <div className="card-body p-4 text-center">
                <img src={images.url6} alt="Médicaments" className="mb-2" style={{ height: '80px' }} />
                <h5 className="card-title fw-bold mb-3">Recherchez les informations de vos médicaments</h5>
                <button className="btn btn-outline-primary rounded-pill px-4" onClick={() => navigate('/inscription')}>Rechercher</button>
              </div>
            </div>
          </div>

          {/* Carte rendez-vous présentiel */}
          <div className="col-md-4 mb-4">
            <div className="card shadow h-100 border-0">
              <div className="card-body p-4 text-center">
                <img src={images.url3} alt="Rendez-vous présentiel" className="mb-2" style={{ height: '80px' }} />
                <h5 className="card-title fw-bold mb-3">Prendre rendez-vous en présentiel</h5>
                <button className="btn btn-outline-primary rounded-pill px-4" onClick={() => navigate('/inscription')}>Rendez-vous</button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Section rendez-vous avec illustration */}
      <div className="container my-5 py-4" style={{ borderRadius: '10px' }}>
        <div className="row align-items-center">
          <div className="col-md-6">
            <img src={images.url3} alt="Illustration médecin et patient" className="img-fluid" />
          </div>
          <div className="col-md-6">
            <h2 className="fw-bold mb-3">Prenez rendez-vous avec un professionnel de la santé</h2>
            <p className="mb-4">
              En cabinet ou en vidéo, consultez votre docteur, médecin généraliste, spécialiste (dentiste, dermatologue, gynécologue, cardiologue, pédiatre, ophtalmologue...) ou professionnel paramédical (kinésithérapeute, ostéopathe, psychologue, diététicien, orthophoniste, podologue...).
            </p>
            <button className="btn rounded-pill px-4" style={{ backgroundColor: '#009EE2', color: 'white' }} onClick={() => navigate('/inscription')}>Prendre rendez-vous</button>
          </div>
        </div>
      </div>

      {/* Section téléconsultation */}
      <div className="container my-5 py-4" style={{width: '100%',  backgroundColor: 'rgba(0, 158, 226, 0.02)', borderRadius: '10px' }}>
        <div className="row align-items-center">
          <div className="col-md-6">
            <h2 className="fw-bold mb-3">Votre télé-consultation à tout moment de la journée</h2>
            <p className="mb-4">
              Besoin de diagnostic médical ? Vous êtes malade, vous avez besoin d'un avis médical ou d'un conseil ? La téléconsultation vous permet d'avoir une réponse rapidement.
            </p>
            <button className="btn rounded-pill px-4" style={{ backgroundColor: '#009EE2', color: 'white' }} onClick={() => navigate('/inscription')}>Téléconsultez</button>
          </div>
          <div className="col-md-6">
            <img src={images.url4} alt="Téléconsultation" className="img-fluid" />
          </div>
        </div>
      </div>

      {/* Section médicaments */}
      <div className="container my-5 py-4" style={{  borderRadius: '10px' }}>
        <div className="row align-items-center">
          <div className="col-md-6" style={{ borderRadius: '10px', padding: '20px' }}>
            <img src={images.url6} alt="Médicaments" className="img-fluid" />
          </div>
          <div className="col-md-6">
            <h2 className="fw-bold mb-3">Tous les détails sur vos médicaments, en quelques clics</h2>
            <p className="mb-4">
              Retrouvez toutes les informations nécessaires sur vos médicaments : posologie, effets secondaires, contre-indications, etc.
            </p>
            <button className="btn rounded-pill px-4" style={{ backgroundColor: '#009EE2', color: 'white' }} onClick={() => navigate('/pharmacie')}>Rechercher un médicament</button>
          </div>
        </div>
      </div>

      {/* Section Téléconsultez en pharmacie */}
      <div className="container my-5 py-4" style={{ backgroundColor: 'rgba(0, 158, 226, 0.02)', width: '100%',borderRadius: '10px' }}>
        <div className="row align-items-center">
          <div className="col-md-6">
            <h2 className="fw-bold mb-3">Téléconsultez en pharmacie</h2>
            <p className="mb-4">
              Besoin d'un diagnostic rapidement ? Sans vous déplacer ?<br/>
              Nos praticiens sont disponibles tout de suite pour une consultation vidéo<br/>
              La téléconsultation est remboursée dans le cadre du parcours de soins coordonnés
            </p>
            <button className="btn rounded-pill px-4" style={{ backgroundColor: '#009EE2', color: 'white' }}>Trouver une pharmacie</button>
          </div>
          <div className="col-md-6">
            <img src={images.url7} className="img-fluid" />
          </div>
        </div>
      </div>
      <MediTrackFooter/>
    </>
  )
}

export default Accueil;