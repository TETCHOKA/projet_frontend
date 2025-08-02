import { useState, useEffect } from 'react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Calendar, User, FileText, Clock, Bell, MessageSquare, Settings, LogOut, Menu, X, Heart, Activity, Pill } from 'lucide-react';
import axios from 'axios';

function PatientDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [currentView, setCurrentView] = useState('dashboard');
  const [loading, setLoading] = useState(true);
  const [patient, setPatient] = useState({});
  const [appointments, setAppointments] = useState([]);
  const [prescriptions, setPrescriptions] = useState([]);
  const [consultations, setConsultations] = useState([]);
  const [healthMetrics, setHealthMetrics] = useState([]);
  const [isAppointmentModalOpen, setIsAppointmentModalOpen] = useState(false);
  const [isAppointmentModalOpen1, setIsAppointmentModalOpen1] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState('');
  const [availableDoctors, setAvailableDoctors] = useState([]);
  const [appointmentDate, setAppointmentDate] = useState('');
  const [appointmentTime, setAppointmentTime] = useState('');
  const [appointmentReason, setAppointmentReason] = useState('');
  const [profil, setProfil] = useState(null);

  
 const [formData, setFormData] = useState({
        poids:'',
        sexe:'',
        maladie:'',
        allergie:'',
        antecedent:'',
        groupe_sanguin:''
    });

    const handleChange = (e) => {
      const { name, value } = e.target;
      setFormData(prevState => ({
          ...prevState,
          [name]: value
      }));
} 


const user = JSON.parse(localStorage.getItem('patient') || '{}');
const id = user.id;
const Profilcomplet =async ()=> {
  try {
    await axios.post('http://localhost:8000/api/profil', {
      ...formData,
      id_user: id, // assure-toi qu’il est bien défini
    });

    setFormData({
      poids: '',
      sexe: '',
      maladie: '',
      allergie: '',
      antecedent: '',
      groupe_sanguin: '',
    });
  } catch (error) {
    if (error.response && error.response.data && error.response.data.errors) {
      console.error("Erreurs de validation :", error.response.data.errors);
    } else {
      console.error("Erreur :", error.message);
    }
  }
}


useEffect(() => {
  const fetchPatientRendezVous = async () => {
    try {
      const patient = JSON.parse(localStorage.getItem('patient') || '{}');
      const response = await axios.get(`http://localhost:8000/api/patients/${patient.id}/rendez-vous`);
      setAppointments(response.data);
    } catch (error) {
      console.error("Erreur lors de la récupération des rendez-vous :", error);
    }
  };
  fetchPatientRendezVous();
}, []);


  useEffect(() => {
    fetchPatientData();
  }, []);

  const fetchPatientData = async () => {
    setLoading(true);
    try {
      // Récupérer les données du patient connecté
      const user = JSON.parse(localStorage.getItem('patient') || '{}');
      const id = user.id;
if (!id) {
  console.error('Aucun patient trouvé');
  setLoading(false);   // n’oublie pas de désactiver ton loader
  return;
}

try {
  const { data } = await axios.get(`http://localhost:8000/api/patient/${id}`);
  setPatient(data.patient);
} catch (err) {
  console.error('Erreur fetch DB:', err);
} finally {
  setLoading(false);
}

//profil completer
try {
  const response = await axios.get(`http://localhost:8000/api/profil/${id}`);
  setProfil(response.data);
} catch (error) {
  console.error("Erreur lors de la récupération du profil :", error);
}

      // Récupérer les rendez-vous
      // const appointmentsRes = await axios.get('/api/patient/appointments');
     
      // Récupérer les prescriptions
      const prescriptionsRes = await axios.get('/api/patient/prescriptions', {
        headers: { 'Authorization': `Bearer ${localStorage.getItem('patient_token')}` }
      });

      // Récupérer l'historique des consultations
      const consultationsRes = await axios.get('/api/patient/consultations', {
        headers: { 'Authorization': `Bearer ${localStorage.getItem('patient_token')}` }
      });

      // Récupérer les métriques de santé
      const healthMetricsRes = await axios.get('/api/patient/health-metrics', {
        headers: { 'Authorization': `Bearer ${localStorage.getItem('patient_token')}` }
      });

      setPatient(patientRes.data);
      setAppointments(appointmentsRes.data || []);
      setPrescriptions(prescriptionsRes.data.data || []);
      setConsultations(consultationsRes.data.data || []);
      setHealthMetrics(healthMetricsRes.data.data || []);

      setLoading(false);
    } catch (error) {
      console.error('Erreur lors du chargement des données:', error);
      setLoading(false);
    }
  };

  const fetchAvailableDoctors = async () => {
    try {
      const response = await axios.get('/api/patient/available-doctors', {
        headers: { 'Authorization': `Bearer ${localStorage.getItem('patient_token')}` }
      });
      setAvailableDoctors(response.data.data || []);
    } catch (error) {
      console.error('Erreur lors du chargement des médecins disponibles:', error);
    }
  };




//selection medecin  

  const fetchDoctors = async () => {
    try {
      const res = await axios.get('http://localhost:8000/api/medecins/valide');
      setAvailableDoctors(res.data);
    } catch (error) {
      console.error("Erreur lors du chargement des médecins :", error);
    }
  };

  fetchDoctors();
 

//modal rendewz-vous
  const handleNewAppointment = async (e) => {
    e.preventDefault();
    if (!selectedDoctor || !appointmentDate || !appointmentTime) {
      alert('Veuillez remplir tous les champs obligatoires');
      return;
    }
    try {
      //const users = JSON.parse(localStorage.getItem('patient'));
    await axios.post('http://localhost:8000/api/rendez-vous', {
        id_patient: user.id,
        id_medecin: selectedDoctor,
        date: appointmentDate,
        heure: appointmentTime,
        motif: appointmentReason
      });
      // Réinitialiser le formulaire
      setSelectedDoctor('');
      setAppointmentDate('');
      setAppointmentTime('');
      setAppointmentReason('');
      setIsAppointmentModalOpen(false);
      setIsAppointmentModalOpen1(false);
      // Recharger les rendez-vous
      fetchPatientData();
    } catch (error) {
      console.error('Erreur lors de la création du rendez-vous:', error);
      alert('Une erreur est survenue lors de la création du rendez-vous');
    }
  };
  
  const openAppointmentModal = () => {
    fetchAvailableDoctors();
    setIsAppointmentModalOpen(true);
  };

  const openAppointmentModal1 = () => {
    setIsAppointmentModalOpen1(true);
  };

  // Format data for charts
  const healthMetricsChart = healthMetrics.map(metric => ({
    date: new Date(metric.created_at).toLocaleDateString('fr-FR'),
    tension: metric.blood_pressure ? parseFloat(metric.blood_pressure.split('/')[0]) : 0,
    poids: metric.weight || 0,
    glycemie: metric.blood_sugar || 0
  }));

  // Format status badges
  const getStatusBadge = (statut) => {
    switch (statut) {
      case 'en_attente':
        return <span className="badge bg-warning text-dark">En attente</span>;
      case 'valide':
        return <span className="badge bg-success">Confirmé</span>;
      case 'annule':
        return <span className="badge bg-danger">Annulé</span>;
      case 'completed':
        return <span className="badge bg-info">Terminé</span>;
      default:
        return <span className="badge bg-secondary">Inconnu</span>;
    }
  };

  // Bootstrap CSS
  const bootstrapCSS = `
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0-alpha1/dist/css/bootstrap.min.css" rel="stylesheet">
  `;

  // Inline styles
  const styles = {
    sidebar: {
      backgroundColor: '#009EE2',
      color: 'white',
      width: sidebarOpen ? '250px' : '80px',
      transition: 'width 0.3s',
      height: '100vh',
      overflowX: 'hidden'
    },
    sidebarItem: {
      padding: '12px 16px',
      display: 'flex',
      alignItems: 'center',
      cursor: 'pointer'
    },
    activeItem: {
      backgroundColor: '#1e4a9e'
    },
    mainContent: {
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
      overflow: 'hidden'
    },
    header: {
      backgroundColor: 'white',
      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
    },
    chartContainer: {
      height: '250px'
    }
  };

  return (
    <>
      {/* Inject Bootstrap CSS */}
      <div dangerouslySetInnerHTML={{ __html: bootstrapCSS }} />
      
      <div className="d-flex">
        {/* Sidebar */}
        <div style={styles.sidebar}>
          <div className="p-3 d-flex justify-content-between align-items-center">
            {sidebarOpen && <h2 className="fs-5 fw-bold m-0">Mon Espace Santé</h2>}
            <button 
              onClick={() => setSidebarOpen(!sidebarOpen)} 
              className="btn btn-sm text-white"
              style={{ backgroundColor: 'transparent' }}
            >
              <Menu size={24} />
            </button>
          </div>
          <nav className="mt-4">
            <ul className="nav flex-column">
              <li className="nav-item">
                <a 
                  className="nav-link text-white" 
                  href="#" 
                  style={{
                    ...styles.sidebarItem, 
                    ...(currentView === 'dashboard' ? styles.activeItem : {})
                  }}
                  onClick={() => setCurrentView('dashboard')}
                >
                  <Activity size={20} className="me-3" />
                  {sidebarOpen && <span>Tableau de bord</span>}
                </a>
              </li>
              <li className="nav-item">
                <a 
                  className="nav-link text-white" 
                  href="#"
                  style={{
                    ...styles.sidebarItem, 
                    ...(currentView === 'appointments' ? styles.activeItem : {})
                  }}
                  onClick={() => setCurrentView('appointments')}
                >
                  <Calendar size={20} className="me-3" />
                  {sidebarOpen && <span>Rendez-vous</span>}
                </a>
              </li>
              <li className="nav-item">
                <a 
                  className="nav-link text-white" 
                  href="#"
                  style={{
                    ...styles.sidebarItem, 
                    ...(currentView === 'prescriptions' ? styles.activeItem : {})
                  }}
                  onClick={() => setCurrentView('prescriptions')}
                >
                  <Pill size={20} className="me-3" />
                  {sidebarOpen && <span>Ordonnances</span>}
                </a>
              </li>
              <li className="nav-item">
                <a 
                  className="nav-link text-white" 
                  href="#"
                  style={{
                    ...styles.sidebarItem, 
                    ...(currentView === 'consultations' ? styles.activeItem : {})
                  }}
                  onClick={() => setCurrentView('consultations')}
                >
                  <FileText size={20} className="me-3" />
                  {sidebarOpen && <span>Consultations</span>}
                </a>
              </li>
              <li className="nav-item">
                <a 
                  className="nav-link text-white" 
                  href="#"
                  style={{
                    ...styles.sidebarItem, 
                    ...(currentView === 'health-metrics' ? styles.activeItem : {})
                  }}
                  onClick={() => setCurrentView('health-metrics')}
                >
                  <Heart size={20} className="me-3" />
                  {sidebarOpen && <span>Mes métriques</span>}
                </a>
              </li>
              <li className="nav-item">
                <a 
                  className="nav-link text-white" 
                  href="#"
                  style={{
                    ...styles.sidebarItem, 
                    ...(currentView === 'messages' ? styles.activeItem : {})
                  }}
                  onClick={() => setCurrentView('messages')}
                >
                  <MessageSquare size={20} className="me-3" />
                  {sidebarOpen && <span>Messages</span>}
                </a>
              </li>
              <li className="nav-item">
                <a 
                  className="nav-link text-white" 
                  href="#"
                  style={{
                    ...styles.sidebarItem, 
                    ...(currentView === 'profile' ? styles.activeItem : {})
                  }}
                  onClick={() => setCurrentView('profile')}
                >
                  <User size={20} className="me-3" />
                  {sidebarOpen && <span>Mon profil</span>}
                </a>
              </li>
            </ul>
            
            {/* Divider */}
            {sidebarOpen && <hr className="my-3 border-top border-light" />}
            
            <ul className="nav flex-column">
              <li className="nav-item">
                <a 
                  className="nav-link text-white" 
                  href="#"
                  style={styles.sidebarItem}
                >
                  <Settings size={20} className="me-3" />
                  {sidebarOpen && <span>Paramètres</span>}
                </a>
              </li>
              <li className="nav-item">
                <a 
                  className="nav-link text-white" 
                  href="#"
                  style={styles.sidebarItem}
                >
                  <LogOut size={20} className="me-3" />
                  {sidebarOpen && <span>Déconnexion</span>}
                </a>
              </li>
            </ul>
          </nav>
        </div>

        {/* Main Content */}
        <div style={styles.mainContent} className="vh-100 overflow-auto">
          {/* Top Navigation */}
          <header className="p-3 d-flex justify-content-between align-items-center" style={styles.header}>
            <div>
              <h1 className="fs-4 fw-semibold m-0">
                {currentView === 'dashboard' && 'Mon tableau de bord'}
                {currentView === 'appointments' && 'Mes rendez-vous'}
                {currentView === 'prescriptions' && 'Mes ordonnances'}
                {currentView === 'consultations' && 'Historique des consultations'}
                {currentView === 'health-metrics' && 'Suivi des métriques de santé'}
                {currentView === 'messages' && 'Messages'}
                {currentView === 'profile' && 'Mon profil'}
              </h1>
            </div>
            <div className="d-flex align-items-center">
              <button className="btn btn-sm btn-light position-relative me-3">
                <Bell size={20} />
                <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                  2
                </span>
              </button>
              <div className="d-flex align-items-center">
                <div className="bg-primary rounded-circle me-2 d-flex align-items-center justify-content-center" style={{ width: '32px', height: '32px' }}>
                  <User size={20} color="white" />
                </div>
                <span className="fw-medium">{patient.nom || 'Patient'}</span>
              </div>
            </div>
          </header>

          {/* Content */}
          <main className="p-3 overflow-auto">
            {loading ? (
              <div className="d-flex justify-content-center align-items-center" style={{ height: '300px' }}>
                <div className="spinner-border text-primary" role="status">
                  <span className="visually-hidden">Chargement...</span>
                </div>
              </div>
            ) : (
              <>
                {/* Dashboard View */}
                {currentView === 'dashboard' && (
                  <>
                    {/* Welcome card */}
                    <div className="card mb-4">
                      <div className="card-body">
                        <h2 className="card-title fw-bold">Bonjour, {patient.nom}</h2>
                        <p className="card-text text-secondary">Bienvenue dans votre espace de suivi médical. Voici votre résumé santé.</p>
                      </div>
                    </div>

                    {/* Quick stats */}
                    <div className="row mb-4">
                      <div className="col-md-3 mb-3 mb-md-0">
                        <div className="card h-100">
                          <div className="card-body">
                            <div className="d-flex justify-content-between mb-2">
                              <h5 className="card-title text-muted fs-6">Prochain RDV</h5>
                              <Calendar size={20} className="text-primary" />
                            </div>
                            {appointments.length > 0 ? (
                              <>
                                <p className="fs-6 fw-bold mb-1">Dr. {appointments[0].doctor_name}</p>
                                <p className="text-muted mb-0">
                                  {new Date(appointments[0].date).toLocaleDateString('fr-FR')} à {appointments[0].time}
                                </p>
                              </>
                            ) : (
                              <p className="text-muted">Aucun rendez-vous prévu</p>
                            )}
                          </div>
                        </div>
                      </div>
                      <div className="col-md-3 mb-3 mb-md-0">
                        <div className="card h-100">
                          <div className="card-body">
                            <div className="d-flex justify-content-between mb-2">
                              <h5 className="card-title text-muted fs-6">Prescriptions actives</h5>
                              <Pill size={20} className="text-success" />
                            </div>
                            <p className="fs-3 fw-bold">{prescriptions.filter(p => !p.completed).length}</p>
                            <p className="text-success m-0">
                              <span className="text-muted fs-6">médicaments à prendre</span>
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="col-md-3 mb-3 mb-md-0">
                        <div className="card h-100">
                          <div className="card-body">
                            <div className="d-flex justify-content-between mb-2">
                              <h5 className="card-title text-muted fs-6">Dernière consultation</h5>
                              <FileText size={20} className="text-info" />
                            </div>
                            {consultations.length > 0 ? (
                              <>
                                <p className="fs-6 fw-bold mb-1">Dr. {consultations[0].doctor_nom}</p>
                                <p className="text-muted mb-0">
                                  {new Date(consultations[0].date).toLocaleDateString('fr-FR')}
                                </p>
                              </>
                            ) : (
                              <p className="text-muted">Aucune consultation</p>
                            )}
                          </div>
                        </div>
                      </div>
                      <div className="col-md-3">
                        <div className="card h-100">
                          <div className="card-body">
                            <div className="d-flex justify-content-between mb-2">
                              <h5 className="card-title text-muted fs-6">Dernières Mesures</h5>
                              <Heart size={20} className="text-danger" />
                            </div>
                            {healthMetrics.length > 0 ? (
                              <>
                                <p className="fs-6 fw-bold mb-1">Tension: {healthMetrics[0].blood_pressure}</p>
                                <p className="text-muted mb-0">
                                  {new Date(healthMetrics[0].created_at).toLocaleDateString('fr-FR')}
                                </p>
                              </>
                            ) : (
                              <p className="text-muted">Aucune mesure</p>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Health Metrics Chart */}
                    <div className="row mb-4">
                      <div className="col-12">
                        <div className="card">
                          <div className="card-body">
                            <h5 className="card-title">Évolution de vos métriques de santé</h5>
                            <div style={styles.chartContainer}>
                              <ResponsiveContainer width="100%" height="100%">
                                <LineChart
                                  data={healthMetricsChart}
                                  margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
                                >
                                  <CartesianGrid strokeDasharray="3 3" />
                                  <XAxis dataKey="date" />
                                  <YAxis />
                                  <Tooltip />
                                  <Legend />
                                  <Line type="monotone" dataKey="tension" stroke="#8884d8" />
                                  <Line type="monotone" dataKey="poids" stroke="#82ca9d" />
                                  <Line type="monotone" dataKey="glycemie" stroke="#ffc658" />
                                </LineChart>
                              </ResponsiveContainer>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Upcoming Appointments */}
                    <div className="row mb-4">
                      <div className="col-md-6">
                        <div className="card h-100">
                          <div className="card-body">
                            <div className="d-flex justify-content-between align-items-center mb-3">
                              <h5 className="card-title">Prochains rendez-vous</h5>
                              <button 
                                className="btn btn-sm btn-primary"
                                onClick={openAppointmentModal}
                              >
                                Nouveau rendez-vous
                              </button>
                            </div>
                            <div className="table-responsive">
                              <table className="table table-hover">
                                <thead>
                                  <tr>
                                    <th>Date</th>
                                    <th>Médecin</th>
                                    <th>Motif</th>
                                    <th>Statut</th>
                                  </tr>
                                </thead>
                                <tbody>
                                  {appointments.slice(0, 3).map(appointment => (
                                    <tr key={appointment.id}>
                                      <td>
                                        {new Date(appointment.date).toLocaleDateString('fr-FR')}
                                        <br />
                                        <small className="text-muted">{appointment.heure}</small>
                                      </td>
                                      <td>Dr. {appointment.medecin?.nom}</td>
                                      <td>{appointment.motif || 'Consultation'}</td>
                                      <td>{getStatusBadge(appointment.statut)}</td>
                                    </tr>
                                  ))}
                                  {appointments.length === 0 && (
                                    <tr>
                                      <td colSpan="4" className="text-center">
                                        Aucun rendez-vous prévu
                                      </td>
                                    </tr>
                                  )}
                                </tbody>
                              </table>
                              {appointments.length > 3 && (
                                <div className="text-end">
                                  <button 
                                    className="btn btn-sm btn-link"
                                    onClick={() => setCurrentView('appointments')}
                                  >
                                    Voir tous les rendez-vous
                                  </button>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="col-md-6">
                        <div className="card h-100">
                          <div className="card-body">
                            <h5 className="card-title mb-3">Ordonnances en cours</h5>
                            <div className="table-responsive">
                              <table className="table table-hover">
                                <thead>
                                  <tr>
                                    <th>Date</th>
                                    <th>Médecin</th>
                                    <th>Médicaments</th>
                                    <th>Fin</th>
                                  </tr>
                                </thead>
                                <tbody>
                                  {prescriptions
                                    .filter(p => !p.completed)
                                    .slice(0, 3)
                                    .map(prescription => (
                                      <tr key={prescription.id}>
                                        <td>{new Date(prescription.date).toLocaleDateString('fr-FR')}</td>
                                        <td>Dr. {prescription.doctor_name}</td>
                                        <td>{prescription.medications.length} médicament(s)</td>
                                        <td>{new Date(prescription.end_date).toLocaleDateString('fr-FR')}</td>
                                      </tr>
                                    ))}
                                  {prescriptions.filter(p => !p.completed).length === 0 && (
                                    <tr>
                                      <td colSpan="4" className="text-center">
                                        Aucune ordonnance en cours
                                      </td>
                                    </tr>
                                  )}
                                </tbody>
                              </table>
                              {prescriptions.filter(p => !p.completed).length > 3 && (
                                <div className="text-end">
                                  <button 
                                    className="btn btn-sm btn-link"
                                    onClick={() => setCurrentView('prescriptions')}
                                  >
                                    Voir toutes les ordonnances
                                  </button>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </>
                )}

                {/* Appointments View */}
                {currentView === 'appointments' && (
                  <div className="card">
                    <div className="card-body">
                      <div className="d-flex justify-content-between align-items-center mb-3">
                        <h5 className="card-title mb-0">Mes rendez-vous</h5>
                        <button 
                          className="btn btn-primary"
                          onClick={openAppointmentModal}
                        >
                          Nouveau rendez-vous
                        </button>
                      </div>

                      <div className="table-responsive">
                        <table className="table table-hover">
                          <thead>
                            <tr>
                              <th>Date</th>
                              <th>Heure</th>
                              <th>Médecin</th>
                              <th>Motif</th>
                              <th>Statut</th>
                              <th>Actions</th>
                            </tr>
                          </thead>
                          <tbody>
                            {appointments.map(appointment => (
                              <tr key={appointment.id}>
                                <td>{new Date(appointment.date).toLocaleDateString('fr-FR')}</td>
                                <td>{appointment.date}</td>
                                <td>Dr. {appointment.medecin?.nom}</td>
                                <td>{appointment.motif || 'Consultation'}</td>
                                <td>{getStatusBadge(appointment.statut)}</td>
                                <td>
                                  {appointment.statut === 'en_attente' && (
                                    <button className="btn btn-sm btn-outline-danger">
                                      Annuler
                                    </button>
                                  )}
                                  {appointment.statut === 'valide' && (
                                    <button className="btn btn-sm btn-outline-danger">
                                      Annuler
                                    </button>
                                  )}
                                  {appointment.status === 'completed' && (
                                    <button className="btn btn-sm btn-outline-primary">
                                      Détails
                                    </button>
                                  )}
                                </td>
                              </tr>
                            ))}
                            {appointments.length === 0 && (
                              <tr>
                                <td colSpan="6" className="text-center">
                                  Vous n'avez aucun rendez-vous
                                </td>
                              </tr>
                            )}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                )}

                {/* Prescriptions View */}
                {currentView === 'prescriptions' && (
                  <div className="card">
                    <div className="card-body">
                      <h5 className="card-title mb-3">Mes ordonnances</h5>
                      
                      <ul className="nav nav-tabs mb-3">
                        <li className="nav-item">
                          <a className="nav-link active" href="#">Actives</a>
                        </li>
                        <li className="nav-item">
                          <a className="nav-link" href="#">Terminées</a>
                        </li>
                        <li className="nav-item">
                          <a className="nav-link" href="#">Toutes</a>
                        </li>
                      </ul>

                      <div className="table-responsive">
                        <table className="table table-hover">
                          <thead>
                            <tr>
                              <th>Date</th>
                              <th>Médecin</th>
                              <th>Médicaments</th>
                              <th>Début</th>
                              <th>Fin</th>
                              <th>Actions</th>
                            </tr>
                          </thead>
                          <tbody>
                            {prescriptions
                              .filter(p => !p.completed)
                              .map(prescription => (
                                <tr key={prescription.id}>
                                  <td>{new Date(prescription.date).toLocaleDateString('fr-FR')}</td>
                                  <td>Dr. {prescription.doctor_name}</td>
                                  <td>
                                    {prescription.medications.slice(0, 2).map(med => med.name).join(', ')}
                                    {prescription.medications.length > 2 ? `... (+${prescription.medications.length - 2})` : ''}
                                  </td>
                                  <td>{new Date(prescription.start_date).toLocaleDateString('fr-FR')}</td>
                                  <td>{new Date(prescription.end_date).toLocaleDateString('fr-FR')}</td>
                                  <td>
                                    <button className="btn btn-sm btn-outline-primary">
                                      Détails
                                    </button>
                                  </td>
                                </tr>
                              ))}
                            {prescriptions.filter(p => !p.completed).length === 0 && (
                              <tr>
                                <td colSpan="6" className="text-center">
                                  Vous n'avez aucune ordonnance active
                                </td>
                              </tr>
                            )}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                )}

                {/* Consultations View */}
                {currentView === 'consultations' && (
                  <div className="card">
                    <div className="card-body">
                      <h5 className="card-title mb-3">Historique des consultations</h5>

                      <div className="table-responsive">
                        <table className="table table-hover">
                          <thead>
                            <tr>
                              <th>Date</th>
                              <th>Médecin</th>
                              <th>Motif</th>
                              <th>Diagnostic</th>
                              <th>Actions</th>
                            </tr>
                          </thead>
                          <tbody>
                                {consultations.map(consultation => (
                                    <tr key={consultation.id}>
                                      <td>{new Date(consultation.date).toLocaleDateString('fr-FR')}</td>
                                      <td>Dr. {consultation.doctor_nom}</td>
                                      <td>{consultation.reason || 'Consultation générale'}</td>
                                      <td>{consultation.diagnosis || 'Non spécifié'}</td>
                                      <td>
                                        <button className="btn btn-sm btn-outline-primary">
                                          Détails
                                        </button>
                                      </td>
                                    </tr>
                                  ))}
                                  {consultations.length === 0 && (
                                    <tr>
                                      <td colSpan="5" className="text-center">
                                        Aucune consultation enregistrée
                                      </td>
                                    </tr>
                                  )}
                                </tbody>
                              </table>
                            </div>
                          </div>
                        </div>
                      )}
      
                      {/* Health Metrics View */}
                      {currentView === 'health-metrics' && (
                        <>
                          <div className="card mb-4">
                            <div className="card-body">
                              <div className="d-flex justify-content-between align-items-center mb-3">
                                <h5 className="card-title mb-0">Mes métriques de santé</h5>
                                <button className="btn btn-primary">
                                  Ajouter une mesure
                                </button>
                              </div>
                              
                              <div style={styles.chartContainer}>
                                <ResponsiveContainer width="100%" height="100%">
                                  <LineChart
                                    data={healthMetricsChart}
                                    margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
                                  >
                                    <CartesianGrid strokeDasharray="3 3" />
                                    <XAxis dataKey="date" />
                                    <YAxis />
                                    <Tooltip />
                                    <Legend />
                                    <Line type="monotone" dataKey="tension" stroke="#8884d8" name="Tension artérielle" />
                                    <Line type="monotone" dataKey="poids" stroke="#82ca9d" name="Poids (kg)" />
                                    <Line type="monotone" dataKey="glycemie" stroke="#ffc658" name="Glycémie (g/L)" />
                                  </LineChart>
                                </ResponsiveContainer>
                              </div>
                            </div>
                          </div>
                          
                          <div className="card">
                            <div className="card-body">
                              <h5 className="card-title mb-3">Historique des mesures</h5>
                              <div className="table-responsive">
                                <table className="table table-hover">
                                  <thead>
                                    <tr>
                                      <th>Date</th>
                                      <th>Tension</th>
                                      <th>Poids (kg)</th>
                                      <th>Glycémie (g/L)</th>
                                      <th>Notes</th>
                                    </tr>
                                  </thead>
                                  <tbody>
                                    {healthMetrics.map(metric => (
                                      <tr key={metric.id}>
                                        <td>{new Date(metric.created_at).toLocaleDateString('fr-FR')}</td>
                                        <td>{metric.blood_pressure || 'N/A'}</td>
                                        <td>{metric.weight || 'N/A'}</td>
                                        <td>{metric.blood_sugar || 'N/A'}</td>
                                        <td>{metric.notes || '-'}</td>
                                      </tr>
                                    ))}
                                    {healthMetrics.length === 0 && (
                                      <tr>
                                        <td colSpan="5" className="text-center">
                                          Aucune mesure enregistrée
                                        </td>
                                      </tr>
                                    )}
                                  </tbody>
                                </table>
                              </div>
                            </div>
                          </div>
                        </>
                      )}
      
                      {/* Messages View */}
                      {currentView === 'messages' && (
                        <div className="card">
                          <div className="card-body">
                            <h5 className="card-title mb-3">Mes messages</h5>
                            
                            <div className="row">
                              <div className="col-md-4 border-end">
                                <div className="mb-3">
                                  <input 
                                    type="text" 
                                    className="form-control" 
                                    placeholder="Rechercher..."
                                  />
                                </div>
                                
                                <div className="list-group">
                                  <a href="#" className="list-group-item list-group-item-action active">
                                    <div className="d-flex w-100 justify-content-between">
                                      <h6 className="mb-1">Dr. Martin</h6>
                                      <small>13:45</small>
                                    </div>
                                    <p className="mb-1 text-truncate">Bonjour, suite à votre dernière consultation...</p>
                                    <small>Il y a 3 heures</small>
                                  </a>
                                  <a href="#" className="list-group-item list-group-item-action">
                                    <div className="d-flex w-100 justify-content-between">
                                      <h6 className="mb-1">Dr. Dupont</h6>
                                      <small>Hier</small>
                                    </div>
                                    <p className="mb-1 text-truncate">Vos résultats d'analyse sont disponibles</p>
                                    <small>14 Oct</small>
                                  </a>
                                  <a href="#" className="list-group-item list-group-item-action">
                                    <div className="d-flex w-100 justify-content-between">
                                      <h6 className="mb-1">Secrétariat</h6>
                                      <small>Lun</small>
                                    </div>
                                    <p className="mb-1 text-truncate">Confirmation de votre rendez-vous</p>
                                    <small>10 Oct</small>
                                  </a>
                                </div>
                              </div>
                              
                              <div className="col-md-8">
                                <div className="d-flex justify-content-between align-items-center border-bottom pb-3 mb-3">
                                  <div>
                                    <h6 className="mb-1">Dr. Martin</h6>
                                    <small className="text-muted">Dernier message: aujourd'hui à 13:45</small>
                                  </div>
                                  <div>
                                    <button className="btn btn-sm btn-outline-primary">
                                      <MessageSquare size={16} className="me-1" />
                                      Nouvelle conversation
                                    </button>
                                  </div>
                                </div>
                                
                                <div style={{ height: '400px', overflowY: 'auto' }} className="mb-3">
                                  <div className="d-flex mb-3">
                                    <div className="bg-primary rounded-circle me-2 d-flex align-items-center justify-content-center" style={{ width: '32px', height: '32px', minWidth: '32px' }}>
                                      <User size={20} color="white" />
                                    </div>
                                    <div className="bg-light rounded p-3" style={{ maxWidth: '80%' }}>
                                      <p className="mb-1">Bonjour Docteur, j'ai une question concernant mon traitement pour l'hypertension.</p>
                                      <small className="text-muted">13:30</small>
                                    </div>
                                  </div>
                                  
                                  <div className="d-flex mb-3 justify-content-end">
                                    <div className="bg-primary text-white rounded p-3" style={{ maxWidth: '80%' }}>
                                      <p className="mb-1">Bonjour, suite à votre dernière consultation, je vous confirme que vous pouvez continuer le traitement comme prescrit. N'hésitez pas à me tenir informé de votre tension.</p>
                                      <small className="text-white opacity-75">13:45</small>
                                    </div>
                                  </div>
                                </div>
                                
                                <div className="input-group">
                                  <input 
                                    type="text" 
                                    className="form-control" 
                                    placeholder="Écrivez votre message..."
                                  />
                                  <button className="btn btn-primary">
                                    Envoyer
                                  </button>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      )}
      
                      {/* Profile View */}
                      {currentView === 'profile' && (
                        <div className="row">
                          <div className="col-md-4 mb-4 mb-md-0">
                            <div className="card">
                              <div className="card-body text-center">
                                <div className="bg-primary rounded-circle mx-auto mb-3 d-flex align-items-center justify-content-center" style={{ width: '100px', height: '100px' }}>
                                  <User size={48} color="white" />
                                </div>
                                <h5 className="card-title">{patient.nom || 'Nom du patient'}</h5>
                                <p className="text-muted mb-2">{patient.email || 'email@exemple.com'}</p>
                                <p className="text-muted mb-3">
                                  ID Patient: {patient.id || '12345'}
                                </p>
                                <button className="btn btn-primary w-100 mb-2"
                                 onClick={openAppointmentModal1}>
                                  Completez le profil
                                </button>
                                <button className="btn btn-outline-primary w-100">
                                  Changer le mot de passe
                                </button>
                              </div>
                            </div>
                          </div>
                          
                          <div className="col-md-8">
                            <div className="card mb-4">
                              <div className="card-body">
                                <h5 className="card-title mb-3">Informations personnelles</h5>
                                <div className="row mb-3">
                                  <div className="col-md-6 mb-3">
                                    <label className="form-label text-muted">Nom complet</label>
                                    <p className="fw-medium">{patient.nom || 'Non renseigné'}</p>
                                  </div>
                                  <div className="col-md-6 mb-3">
                                    <label className="form-label text-muted">Poids</label>
                                    <p className="fw-medium">{profil.poids || 'Non renseignée'}</p>
                                  </div>
                                  <div className="col-md-6 mb-3">
                                    <label className="form-label text-muted">Sexe</label>
                                    <p className="fw-medium">{profil.sexe || 'Non renseigné'}</p>
                                  </div>
                                  <div className="col-md-6 mb-3">
                                    <label className="form-label text-muted">Groupe sanguin</label>
                                    <p className="fw-medium">{profil.groupe_sanguin || 'Non renseigné'}</p>
                                  </div>
                                  <div className="col-md-6 mb-3">
                                    <label className="form-label text-muted">Téléphone</label>
                                    <p className="fw-medium">{patient.phone || 'Non renseigné'}</p>
                                  </div>
                                  <div className="col-md-6 mb-3">
                                    <label className="form-label text-muted">Email</label>
                                    <p className="fw-medium">{patient.email || 'Non renseigné'}</p>
                                  </div>
                                </div>
                              </div>
                            </div>
                            
                            <div className="card mb-4">
                              <div className="card-body">
                                <h5 className="card-title mb-3">Informations médicales</h5>
                                <div className="row mb-3">
                                  <div className="col-md-6 mb-3">
                                    <label className="form-label text-muted">Allergies</label>
                                    <p className="fw-medium">{profil.allergie || 'Aucune allergie connue'}</p>
                                  </div>
                                  <div className="col-md-6 mb-3">
                                    <label className="form-label text-muted">Maladies chroniques</label>
                                    <p className="fw-medium">{profil.maladie || 'Aucune maladie chronique déclarée'}</p>
                                  </div>
                                  <div className="col-md-6 mb-3">
                                    <label className="form-label text-muted">Médecin traitant</label>
                                    <p className="fw-medium">Dr. {patient.primary_doctor || 'Non assigné'}</p>
                                  </div>
                                  <div className="col-md-6 mb-3">
                                    <label className="form-label text-muted">Antecedents medicaux</label>
                                    <p className="fw-medium">{profil.antecedent || 'Non renseigné'}</p>
                                  </div>
                                </div>
                              </div>
                            </div>
                            
                            <div className="card">
                              <div className="card-body">
                                <h5 className="card-title mb-3">Personnes à contacter en cas d'urgence</h5>
                                <div className="table-responsive">
                                  <table className="table">
                                    <thead>
                                      <tr>
                                        <th>Nom</th>
                                        <th>Relation</th>
                                        <th>Téléphone</th>
                                        <th>Actions</th>
                                      </tr>
                                    </thead>
                                    <tbody>
                                      {patient.emergency_contacts && patient.emergency_contacts.length > 0 ? (
                                        patient.emergency_contacts.map((contact, index) => (
                                          <tr key={index}>
                                            <td>{contact.name}</td>
                                            <td>{contact.relation}</td>
                                            <td>{contact.phone}</td>
                                            <td>
                                              <button className="btn btn-sm btn-outline-primary me-2">
                                                Éditer
                                              </button>
                                              <button className="btn btn-sm btn-outline-danger">
                                                Supprimer
                                              </button>
                                            </td>
                                          </tr>
                                        ))
                                      ) : (
                                        <tr>
                                          <td colSpan="4" className="text-center">
                                            Aucun contact d'urgence enregistré
                                          </td>
                                        </tr>
                                      )}
                                    </tbody>
                                  </table>
                                </div>
                                <button className="btn btn-primary">
                                  Ajouter un contact
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      )}
                    </>
                  )}
                </main>
              </div>
            </div>
      
            {/* New Appointment Modal */}
            {isAppointmentModalOpen && (
              <div className="modal d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
                <div className="modal-dialog modal-dialog-centered">
                  <div className="modal-content">
                    <div className="modal-header">
                      <h5 className="modal-title">Prendre un rendez-vous</h5>
                      <button 
                        type="button" 
                        className="btn-close"
                        onClick={() => setIsAppointmentModalOpen(false)}
                      ></button>
                    </div>
                    <div className="modal-body">
                      <form onSubmit={handleNewAppointment}>
                        <div className="mb-3">
                          <label htmlFor="doctor" className="form-label">Médecin</label>
                          <select 
                            className="form-select" 
                            name="doctor"
                            value={selectedDoctor || ''}
                            onChange={(e) => setSelectedDoctor(e.target.value)}
                            required
                          >
                            <option value="">Sélectionnez un médecin</option>
                            {availableDoctors.map(doctor => (
                              <option key={doctor.id_medecin} value={doctor.id_medecin}>
                                Dr. {doctor.nom} - {doctor.specialite}
                              </option>
                            ))}
                          </select>
                        </div>
                        <div className="mb-3">
                          <label htmlFor="date" className="form-label">Date</label>
                          <input 
                            type="date" 
                            className="form-control" 
                           name="date"
                            value={appointmentDate}
                            onChange={(e) => setAppointmentDate(e.target.value)}
                            required
                          />
                        </div>
                        <div className="mb-3">
                          <label htmlFor="time" className="form-label">Heure</label>
                          <input 
                            type="time" 
                            className="form-control" 
                            name="heure"
                            value={appointmentTime}
                            onChange={(e) => setAppointmentTime(e.target.value)}
                            required
                          />
                        </div>
                        <div className="mb-3">
                          <label htmlFor="reason" className="form-label">Motif</label>
                          <textarea 
                            className="form-control" 
                            name="motif"
                            rows="3"
                            value={appointmentReason}
                            onChange={(e) => setAppointmentReason(e.target.value)}
                          ></textarea>
                        </div>
                        <div className="d-flex justify-content-end">
                          <button 
                            type="button" 
                            className="btn btn-secondary me-2"
                            onClick={() => setIsAppointmentModalOpen(false)}
                          >
                            Annuler
                          </button>
                          <button type="submit" className="btn btn-primary">
                            Confirmer le rendez-vous
                          </button>
                        </div>
                      </form>
                    </div>
                  </div>
                </div>
              </div>
            )}







             {/* Profil Modal */}
             {isAppointmentModalOpen1 && (
              <div className="modal d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
                <div className="modal-dialog modal-dialog-centered">
                  <div className="modal-content">
                    <div className="modal-header">
                      <h5 className="modal-title">Competez vos informations</h5>
                      <button 
                        type="button" 
                        className="btn-close"
                        onClick={() => setIsAppointmentModalOpen1(false)}
                      ></button>
                    </div>
                    <div className="modal-body">
                      <form onSubmit={Profilcomplet}>
                        <div className="mb-3">
                          <label htmlFor="doctor" className="form-label">Poids</label>
                          <input 
                                    type="text" 
                                    className="form-control" 
                                    placeholder="Entrez votre poids"  
                                    name="poids"
                                    value={formData.poids}
                                    onChange={handleChange}
                                />
                        </div>

                        <div className="mb-3">
                          <label htmlFor="doctor" className="form-label">Sexe</label>
                          <input 
                                    type="text" 
                                    className="form-control" 
                                    placeholder="Entrez votre sexe"  
                                    name="sexe"
                                    value={formData.sexe}
                                    onChange={handleChange}
                                />
                        </div>
                        <div className="mb-3">
                          <label htmlFor="doctor" className="form-label">Groupe sanguin</label>
                          <input 
                                    type="text" 
                                    className="form-control" 
                                    placeholder="Entrez votre groupe sanguin"  
                                    name="groupe_sanguin"
                                    value={formData.groupe_sanguin}
                                    onChange={handleChange}
                                />
                        </div>

                        <div className="mb-3">
                          <label htmlFor="doctor" className="form-label">Allergies</label>
                          <input 
                                    type="text" 
                                    className="form-control" 
                                    placeholder="Allergies"  
                                    name="allergie"
                                    value={formData.allergie}
                                    onChange={handleChange}
                                />
                        </div>
                        <div className="mb-3">
                          <label htmlFor="doctor" className="form-label">Maladies</label>
                          <input 
                                    type="text" 
                                    className="form-control" 
                                    placeholder="maladie"  
                                    name="maladie"
                                    value={formData.maladie}
                                    onChange={handleChange}
                                />
                        </div>
                        <div className="mb-3">
                          <label htmlFor="doctor" className="form-label">Antecedents</label>
                          <input 
                                    type="text" 
                                    className="form-control" 
                                    placeholder="Antecedent"  
                                    name="antecedent"
                                    value={formData.antecedant}
                                    onChange={handleChange}
                                />
                        </div>
                        <div className="d-flex justify-content-end">
                          <button 
                            type="button" 
                            className="btn btn-secondary me-2"
                            onClick={() => setIsAppointmentModalOpen1(false)}
                          >
                            Annuler
                          </button>
                          <button type="submit" className="btn btn-primary">
                            Confirmer
                          </button>
                        </div>
                      </form>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </>
        );
      }
      
      export default PatientDashboard;