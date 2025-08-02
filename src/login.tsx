import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import axios from 'axios';
import { useLocation } from 'react-router-dom';
import { Cursor } from 'react-bootstrap-icons';
import { Pointer } from 'lucide-react';


const styles = {
  loginContainer: {
    maxWidth: '500px',
    margin: '50px auto',
  },
  formArea: {
    padding: '20px',
  },
  heading: {
    color: '#0099E0',
    marginBottom: '15px',
    fontSize: '24px',
    fontWeight: 'bold',
  },
  formDescription: {
    marginBottom: '20px',
    color: '#333',
  },
  inputField: {
    width: '100%',
    padding: '12px',
    marginBottom: '15px',
    borderRadius: '4px',
    border: '1px solid #ccc',
  },
  forgotPassword: {
    color: '#0099E0',
    fontSize: '14px',
    textDecoration: 'none',
    display: 'block',
    marginBottom: '20px',
    cursor: 'pointer',
  },
  createAccountBox: {
    backgroundColor: '#E6F4FB',
    padding: '20px',
    borderRadius: '4px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '20px',
  },
  createAccountText: {
    margin: '0',
    color: '#333',
    cursor:'pointer'
  },
  createAccountLink: {
    color: '#0099E0',
    textDecoration: 'none',
    fontWeight: 'bold',
    cursor:'pointer'
  },
  submitButton: {
    backgroundColor: '#0099E0',
    color: 'white',
    border: 'none',
    padding: '10px 25px',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '16px',
  },
  errorText: {
    color: 'red',
    fontSize: '14px',
    marginTop: '5px',
  },
  illustrationImage: {
    width: '60px',
    height: 'auto',
  },
  passwordContainer: {
    position: 'relative',
  },
  passwordToggle: {
    position: 'absolute',
    right: '10px',
    top: '50%',
    transform: 'translateY(-50%)',
    background: 'none',
    border: 'none',
    cursor: 'pointer',
  }
};


const conn = {
    url:'src/images/3173494.jpg'
}

function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const message = location.state?.message;
  
  // État pour les champs du formulaire
  const [formData, setFormData] = useState({
    email: '',
    mot_de_passe: '',
  });

  // États pour la gestion des erreurs et du chargement
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  // Gestion des changements dans les champs
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
    
    // Réinitialiser l'erreur pour ce champ
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: ''
      });
    }
  };

  // Validation du formulaire
  const validateForm = () => {
    let tempErrors = {};
    let isValid = true;

    // Validation de l'email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email) {
      tempErrors.email = "L'email est requis";
      isValid = false;
    } else if (!emailRegex.test(formData.email)) {
      tempErrors.email = "Format d'email invalide";
      isValid = false;
    }

    // Validation du mot de passe
    if (!formData.mot_de_passe) {
      tempErrors.mot_de_passe = "Le mot de passe est requis";
      isValid = false;
    }

    setErrors(tempErrors);
    return isValid;
  };

  // Gestion de l'oubli de mot de passe
  const handleForgotPassword = () => {
    navigate('/reset-password');
  };

  // Gestion de la création de compte
  const handleCreateAccount = () => {
    navigate('/inscription');
  };

  // Toggle mot de passe visible/invisible
  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  // Soumission du formulaire
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (validateForm()) {
      setIsSubmitting(true);
         console.log("Données envoyées :", formData);
      try {
        const response = await axios.post('http://localhost:8000/api/login', formData,
          {
            headers: {
              'Content-Type': 'application/json',
              'Accept': 'application/json'
            }
          }
        );
        console.log('Login successful:', response.data);
     

        localStorage.setItem('patient', JSON.stringify(response.data.user));
        localStorage.setItem('id', response.data.user.toString());
        // Stocker le token d'authentification si présent dans la réponse
        if (response.data.token) {
          localStorage.setItem('authToken', response.data.token);
        }
        
        // Redirection vers le tableau de bord ou la page d'accueil
        navigate('/dashboard_patient');
        
      } catch (error) {
        console.error('Error during login:', error);
             
  if (error.response && error.response.data) {
    console.log("Réponse Laravel :", error.response.data);

    if (error.response.data.errors) {
      setErrors(error.response.data.errors);
    } else if (error.response.data.message) {
      alert(error.response.data.message);
    }
  }
        // Afficher le message d'erreur du serveur ou un message générique
        setErrors({
          ...errors,
          form: error.response?.data?.message || 'Identifiants incorrects. Veuillez réessayer.'
        });
        
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  return (
    <div style={styles.loginContainer}>
        {message && <div className="alert alert-success">{message}</div>}
      <div style={styles.formArea}>
        <h2 style={styles.heading}>Se connecter</h2>
        <p style={styles.formDescription}>Renseignez votre email et mot de passe</p>
        
        {errors.form && <div style={styles.errorText}>{errors.form}</div>}
        
        <form onSubmit={handleSubmit}>
          <div>
            <input 
              type="email" 
              name="email"
              placeholder="Email" 
              value={formData.email}
              onChange={handleChange}
              style={styles.inputField}
            />
            {errors.email && <div style={styles.errorText}>{errors.email}</div>}
          </div>
          
          <div style={styles.passwordContainer}>
            <input 
              type={showPassword ? "text" : "password"}
              name="mot_de_passe"
              placeholder="Mot de passe" 
              value={formData.mot_de_passe}
              onChange={handleChange}
              style={styles.inputField}
            />
            <button 
              type="button" 
              onClick={togglePasswordVisibility}
              style={styles.passwordToggle}
              aria-label={showPassword ? "Masquer le mot de passe" : "Afficher le mot de passe"}
            >
              {showPassword ? (
                <svg width="20" height="20" fill="currentColor" viewBox="0 0 16 16">
                  <path d="M13.359 11.238C15.06 9.72 16 8 16 8s-3-5.5-8-5.5a7.028 7.028 0 0 0-2.79.588l.77.771A5.944 5.944 0 0 1 8 3.5c2.12 0 3.879 1.168 5.168 2.457A13.134 13.134 0 0 1 14.828 8c-.058.087-.122.183-.195.288-.335.48-.83 1.12-1.465 1.755-.165.165-.337.328-.517.486l.708.709z"/>
                  <path d="M11.297 9.176a3.5 3.5 0 0 0-4.474-4.474l.823.823a2.5 2.5 0 0 1 2.829 2.829l.822.822zm-2.943 1.299.822.822a3.5 3.5 0 0 1-4.474-4.474l.823.823a2.5 2.5 0 0 0 2.829 2.829z"/>
                  <path d="M3.35 5.47c-.18.16-.353.322-.518.487A13.134 13.134 0 0 0 1.172 8l.195.288c.335.48.83 1.12 1.465 1.755C4.121 11.332 5.881 12.5 8 12.5c.716 0 1.39-.133 2.02-.36l.77.772A7.029 7.029 0 0 1 8 13.5C3 13.5 0 8 0 8s.939-1.721 2.641-3.238l.708.709zm10.296 8.884-12-12 .708-.708 12 12-.708.708z"/>
                </svg>
              ) : (
                <svg width="20" height="20" fill="currentColor" viewBox="0 0 16 16">
                  <path d="M16 8s-3-5.5-8-5.5S0 8 0 8s3 5.5 8 5.5S16 8 16 8zM1.173 8a13.133 13.133 0 0 1 1.66-2.043C4.12 4.668 5.88 3.5 8 3.5c2.12 0 3.879 1.168 5.168 2.457A13.133 13.133 0 0 1 14.828 8c-.058.087-.122.183-.195.288-.335.48-.83 1.12-1.465 1.755C11.879 11.332 10.119 12.5 8 12.5c-2.12 0-3.879-1.168-5.168-2.457A13.134 13.134 0 0 1 1.172 8z"/>
                  <path d="M8 5.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM4.5 8a3.5 3.5 0 1 1 7 0 3.5 3.5 0 0 1-7 0z"/>
                </svg>
              )}
            </button>
            {errors.mot_de_passe && <div style={styles.errorText}>{errors.mot_de_passe}</div>}
          </div>
          
          <a 
            onClick={handleForgotPassword} 
            style={styles.forgotPassword}
          >
            Mot de passe oublier
          </a>
          
          <div style={styles.createAccountBox}>
            <div>
              <p style={styles.createAccountText}>Pas encore de compte ?</p>
              <a 
                onClick={handleCreateAccount}
                style={styles.createAccountLink}
              >
                Créer un compte
              </a>
            </div>
            <img 
              src={conn.url} 
              alt="Illustration utilisateur" 
              style={styles.illustrationImage}
            />
          </div>
          
          <button 
            type="submit" 
            style={styles.submitButton}
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Connexion...' : 'Suivant'}
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;