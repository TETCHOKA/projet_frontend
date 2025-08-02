import React from 'react';
import { Facebook, Instagram, Globe } from 'lucide-react';
import 'C:/Users/PC/Desktop/Fil_rouge/fil/src/index.css' 

const MediTrackFooter = () => {

    const logo = {
        url :'src/images/Group 5.png',
        alt :'logo',
      }
  return (
    <footer style={{ backgroundColor: '#009EE2', padding: '30px 40px' }}>
      <div className="container-fluid">
        {/* Logo */}
        <div className="mb-4">
          <h3 className="text-white font-italic"><img src={logo.url} alt={logo.alt} className="img-fluid"/></h3>
        </div>
        
        {/* Main Footer Content */}
        <br />
        <br />
        <div className="row mb-5">
          {/* ACCES Column */}
          <div className="col-md-3">
            <h6 className="text-white text-uppercase mb-3">ACCES</h6>
            <ul className="list-unstyled">
              <li className="mb-2">
                <a href="#" className="text-white" style={{ textDecoration: 'none' }}>Patient</a>
              </li>
              <li className="mb-2">
                <a href="#" className="text-white" style={{ textDecoration: 'none' }}>Professionnel de santé</a>
              </li>
              <li className="mb-2">
                <a href="#" className="text-white" style={{ textDecoration: 'none' }}>Entreprise</a>
              </li>
              <li className="mb-2">
                <a href="#" className="text-white" style={{ textDecoration: 'none' }}>Universités/Écoles</a>
              </li>
            </ul>
          </div>
          
          {/* AIDE Column */}
          <div className="col-md-3">
            <h6 className="text-white text-uppercase mb-3">AIDE</h6>
            <ul className="list-unstyled">
              <li className="mb-2">
                <a href="#" className="text-white" style={{ textDecoration: 'none' }}>Faq</a>
              </li>
              <li className="mb-2">
                <a href="#" className="text-white" style={{ textDecoration: 'none' }}>Nous contacter</a>
              </li>
              <li className="mb-2">
                <a href="#" className="text-white" style={{ textDecoration: 'none' }}>Conseil santé</a>
              </li>
              <li className="mb-2">
                <a href="#" className="text-white" style={{ textDecoration: 'none' }}>Centre de santé</a>
              </li>
            </ul>
          </div>
          
          {/* SECURITE Column */}
          <div className="col-md-3">
            <h6 className="text-white text-uppercase mb-3">SECURITE</h6>
            <ul className="list-unstyled">
              <li className="mb-2">
                <a href="#" className="text-white" style={{ textDecoration: 'none' }}>Politique de confidentialité</a>
              </li>
            </ul>
          </div>
          
          {/* Alert Box */}
          <div className="col-md-3">
            <div className="p-3 rounded" style={{ backgroundColor: '#BE3737' }}>
              <p className="text-white mb-0 text-center">Medi Track n'est pas un<br />service d'urgence</p>
            </div>
          </div>
        </div>
        
        {/* Bottom Links and Social */}
        <div className="row">
          <div className="col-12">
            <div className="bg-white rounded p-3 d-flex flex-wrap justify-content-between align-items-center">
              <div className="d-flex flex-wrap">
                <a href="#" style={{ color: '#009EE2', textDecoration: 'none', fontWeight: 'bold', marginRight: '1.5rem', marginBottom: '0.5rem' }}>Mentions légales</a>
                <a href="#" style={{ color: '#009EE2', textDecoration: 'none', fontWeight: 'bold', marginRight: '1.5rem', marginBottom: '0.5rem' }}>Déclaration index</a>
                <a href="#" style={{ color: '#009EE2', textDecoration: 'none', fontWeight: 'bold', marginRight: '1.5rem', marginBottom: '0.5rem' }}>Cookies</a>
                <a href="#" style={{ color: '#009EE2', textDecoration: 'none', fontWeight: 'bold', marginRight: '1.5rem', marginBottom: '0.5rem' }}>
                  Politique<br className="d-none d-md-block" /> de confidentialité
                </a>
                <a href="#" style={{ color: '#009EE2', textDecoration: 'none', fontWeight: 'bold', marginBottom: '0.5rem' }}>Référencement</a>
              </div>
              <div className="d-flex mt-3 mt-md-0">
                <a href="#" style={{ color: '#009EE2', textDecoration: 'none', marginRight: '1rem' }}>
                  <Facebook size={20} />
                </a>
                <a href="#" style={{ color: '#009EE2', textDecoration: 'none', marginRight: '1rem' }}>
                  <Instagram size={20} />
                </a>
                <a href="#" style={{ color: '#009EE2', textDecoration: 'none' }}>
                  <Globe size={20} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default MediTrackFooter;