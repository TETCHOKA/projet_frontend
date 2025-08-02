import Navbar from "./composants/navbar";
import React, { useState } from 'react';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';

const styles = {
  signupContainer: {
    maxWidth: '900px',
    margin: '50px auto',
  },
  formArea: {
    backgroundColor: '#fff',
    borderRadius: '10px',
    padding: '30px',
    boxShadow: '0 0 15px rgba(0,0,0,0.1)',
  },
  btnSignup: {
    backgroundColor: '#009EE2',
    color: 'white',
    border: 'none',
    padding: '8px 20px',
    borderRadius: '5px',
  },
  checkboxArea: {
    backgroundColor: '#e5f7ff',
    padding: '15px',
    borderRadius: '5px',
    margin: '20px 0',
  },
  illustrationContainer: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  heading: {
    color: '#009EE2',
    marginBottom: '25px',
  },
  loginLink: {
    marginTop: '20px',
  },
  loginLinkAnchor: {
    color: '#00a8ff',
    textDecoration: 'none',
  },
  illustrationImage: {
    maxWidth: '100%',
    height: 'auto',
  }
};

const logo = {
    url :'src/images/7050949-removebg-preview.png',
    alt :'inscription',
};

function Inscription() {
    const [formData, setFormData] = useState({
        nom: '',
        email: '',
        mot_de_passe: '',
        mot_de_passe_confirmation: ''
    });

    const [errors, setErrors] = useState({});

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prevState => ({
            ...prevState,
            [name]: value
        }));
    };

    const validateForm = () => {
        const newErrors = {};
        // Vérification des champs requis
        if (!formData.nom) newErrors.nom = 'Nom requis';
        if (!formData.email) {
            newErrors.email = 'Email requis';
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = 'Email invalide';
        }

        if (!formData.mot_de_passe) {
            newErrors.mot_de_passe = 'Mot de passe requis';
        } else if (formData.mot_de_passe.length < 8) {
            newErrors.mot_de_passe = 'Le mot de passe doit contenir au moins 8 caractères';
        }

        if (formData.mot_de_passe_confirmation  !== formData.mot_de_passe) {
            newErrors.mot_de_passe_confirmation  = 'Les mots de passe ne correspondent pas';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (validateForm()) {
            // Logique de soumission du formulaire
            console.log('Formulaire valide', formData);

            setFormData({
                nom: '',
                email: '',
                mot_de_passe: '',
                mot_de_passe_confirmation : ''
            });

            try {
                 

                //await axios.get('http://localhost:8000/sanctum/csrf-cookie');

                const response = await axios.post('http://localhost:8000/api/register', formData);
                console.log(response.data);
            } catch (error) {
                console.error('Error during registration', error);
            }
        } else {
            console.log('Formulaire invalide', errors);
        }
    };

    return (
        <>
            <div className="container" style={styles.signupContainer}>
                <div className="row" style={styles.formArea}>
                    <div className="col-md-6">
                        <h2 style={styles.heading}>Nouveau sur Medi Track ?</h2>
                        <p className="text-muted mb-4">Renseignez vos informations</p>
                        <form onSubmit={handleSubmit}>
                            <div className="mb-3">
                                <input 
                                    type="text" 
                                    className="form-control" 
                                    placeholder="Entrez votre nom" 
                                    name="nom" 
                                    value={formData.nom}
                                    onChange={handleChange}
                                    aria-invalid={!!errors.nom} 
                                />
                                {errors.nom && <small className="text-danger">{errors.nom}</small>}
                            </div>
                            <div className="mb-3">
                                <input 
                                    type="email" 
                                    className="form-control" 
                                    placeholder="Entrez votre email"  
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    aria-invalid={!!errors.email}
                                />
                                {errors.email && <small className="text-danger">{errors.email}</small>}
                            </div>
                            
                            <div className="mb-3">
                                <input 
                                    type="password" 
                                    className="form-control" 
                                    placeholder="Votre mot de passe" 
                                    name="mot_de_passe"
                                    value={formData.mot_de_passe}
                                    onChange={handleChange}
                                    aria-invalid={!!errors.mot_de_passe}
                                />
                                {errors.mot_de_passe && <small className="text-danger">{errors.mot_de_passe}</small>}
                            </div>
                            
                            <div className="mb-3">
                                <input 
                                    type="password" 
                                    className="form-control" 
                                    placeholder="Confirmez votre mot de passe" 
                                    name="mot_de_passe_confirmation"
                                    value={formData.mot_de_passe_confirmation }
                                    onChange={handleChange}
                                    aria-invalid={!!errors.mot_de_passe_confirmation }
                                />
                                {errors.mot_de_passe_confirmation  && <small className="text-danger">{errors.mot_de_passe_confirmation }</small>}
                            </div>
                            
                            <div style={styles.checkboxArea}>
                                <div className="form-check">
                                    <input className="form-check-input" type="checkbox" id="termsCheck" required />
                                    <label className="form-check-label" htmlFor="termsCheck">
                                        J'accepte les <a href="#">conditions d'utilisation</a> et la <a href="#">politique de protection des données</a>
                                    </label>
                                </div>
                            </div>
                            
                            <button type="submit" className="btn" style={styles.btnSignup}>S'inscrire</button>
                        </form>
                        
                        <div style={styles.loginLink}>
                            <p>Vous avez déjà un compte ? <a href="/login" style={styles.loginLinkAnchor}>Connectez-vous</a></p>
                        </div>
                    </div>
                    
                    <div className="col-md-6" style={styles.illustrationContainer}>
                        {/* Image fournie par l'utilisateur */}
                        <img 
                            src={logo.url} 
                            alt={logo.alt}
                            style={styles.illustrationImage}
                        />
                    </div>
                </div>
            </div>
        </>
    );
}

export default Inscription;
