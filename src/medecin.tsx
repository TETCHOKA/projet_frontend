import { useState, useEffect } from 'react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Calendar, User, FileText, Clock, Bell, MessageSquare, Settings, LogOut, Menu, Heart, Activity, Pill, Stethoscope, Users, Plus, Search, Filter, Download, ChevronDown } from 'lucide-react';
import axios from 'axios';

function Medecindashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [currentView, setCurrentView] = useState('dashboard');
  const [loading, setLoading] = useState(true);
  const [doctor, setDoctor] = useState({});
  const [appointments, setAppointments] = useState([]);
  const [patients, setPatients] = useState([]);
  const [consultations, setConsultations] = useState([]);
  const [prescriptions, setPrescriptions] = useState([]);
  const [messages, setMessages] = useState([]);
  const [stats, setStats] = useState({});
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [patientDetails, setPatientDetails] = useState(null);
  const [showPatientModal, setShowPatientModal] = useState(false);
  const [showConsultationModal, setShowConsultationModal] = useState(false);
  const [selectedAppointment, setSelectedAppointment] = useState(null);
  const [consultationData, setConsultationData] = useState({
    reason: '',
    symptoms: '',
    diagnosis: '',
    treatment: '',
    notes: '',
    follow_up_needed: false,
    follow_up_date: ''
  });
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  useEffect(() => {
    fetchDoctorData();
  }, []);


//rendez-vous
useEffect(() => {
  const fetchAppointments = async () => {
    const id_medecin = localStorage.getItem('id_medecin');
    try {
      const response = await axios.get(`http://localhost:8000/api/medecin/${id_medecin}/rendez-vous`);
      console.log("Rendez-vous reçus :", response.data); // ← Ajoute ça pour debug
      setAppointments(response.data);
    } catch (error) {
      console.error("Erreur lors du chargement des rendez-vous :", error);
    }
  };

  fetchAppointments();
}, []);





  const fetchDoctorData = async () => {
    setLoading(true);
    try {
      // Récupérer les données du médecin connecté
      // Nouveau code : récupération par ID stocké
const id = localStorage.getItem('id_medecin');
if (!id) {
  console.error('Aucun id_medecin trouvé');
  setLoading(false);   
}

try {
  const { data } = await axios.get(`http://localhost:8000/api/medecin/${id}`);
  setDoctor(data.medecin);
} catch (err) {
  console.error('Erreur fetch DB:', err);
} finally {
  setLoading(false);
}

      // Récupérer les rendez-vous
      const appointmentsRes = await axios.get('http://localhost:8000/api/medecin/{id_medecin}/rendez-vous');
      
      // Récupérer les patients
      const patientsRes = await axios.get('/api/doctor/patients', {
        headers: { 'Authorization': `Bearer ${localStorage.getItem('doctor_token')}` }
      });

      // Récupérer l'historique des consultations
      const consultationsRes = await axios.get('/api/doctor/consultations', {
        headers: { 'Authorization': `Bearer ${localStorage.getItem('doctor_token')}` }
      });

      // Récupérer les prescriptions
      const prescriptionsRes = await axios.get('/api/doctor/prescriptions', {
        headers: { 'Authorization': `Bearer ${localStorage.getItem('doctor_token')}` }
      });

      // Récupérer les messages
      const messagesRes = await axios.get('/api/doctor/messages', {
        headers: { 'Authorization': `Bearer ${localStorage.getItem('doctor_token')}` }
      });

      // Récupérer les statistiques
      const statsRes = await axios.get('/api/doctor/stats', {
        headers: { 'Authorization': `Bearer ${localStorage.getItem('doctor_token')}` }
      });

      setDoctor(doctorRes.data);
      //setAppointments(appointmentsRes.data || []);
      setPatients(patientsRes.data || []);
      setConsultations(consultationsRes.data || []);
      setPrescriptions(prescriptionsRes.data || []);
      setMessages(messagesRes.data || []);
      setStats(statsRes.data || {});

      setLoading(false);
    } catch (error) {
      console.error('Erreur lors du chargement des données:', error);
      setLoading(false);
    }
  };

  const fetchPatientDetails = async () => {
    try {
      const user = JSON.parse(localStorage.getItem('patient') || '{}');
      const ids = user.id;
      const response1 = await axios.get(`http://localhost:8000/api/profil/${ids}`, {
      });
      setPatientDetails(response1.data);
      setShowPatientModal(true);
    } catch (error) {
      console.error('Erreur lors du chargement des détails du patient:', error);
    }
  };
//validation des rendez-vous
  const handleAppointmentStatusChange = async (appointmentId, newStatus) => {
    try {
      await axios.put(`http://localhost:8000/api/rendez-vous/${appointmentId}/confirmer`);
      // Mettre à jour la liste des rendez-vous
      fetchDoctorData();
    } catch (error) {
      console.error('Erreur lors de la mise à jour du statut du rendez-vous:', error);
    }
  };

  const handleStartConsultation = (appointment) => {
    setSelectedAppointment(appointment);
    setConsultationData({
      ...consultationData,
      reason: appointment.reason || ''
    });
    setShowConsultationModal(true);
  };

  const handleConsultationSubmit = async (e) => {
    e.preventDefault();
    
    try {
      await axios.post('/api/doctor/consultations', {
        patient_id: selectedAppointment.patient_id,
        appointment_id: selectedAppointment.id,
        ...consultationData
      }, {
        headers: { 'Authorization': `Bearer ${localStorage.getItem('doctor_token')}` }
      });

      // Mettre à jour le statut du rendez-vous
      await handleAppointmentStatusChange(selectedAppointment.id, 'completed');
      
      // Réinitialiser le formulaire
      setConsultationData({
        reason: '',
        symptoms: '',
        diagnosis: '',
        treatment: '',
        notes: '',
        follow_up_needed: false,
        follow_up_date: ''
      });
      setShowConsultationModal(false);
      setSelectedAppointment(null);

      // Recharger les données
      fetchDoctorData();
    } catch (error) {
      console.error('Erreur lors de l\'enregistrement de la consultation:', error);
    }
  };

  const handleSearchPatients = (e) => {
    setSearchTerm(e.target.value);
  };

  const filteredPatients = patients.filter(patient => 
    patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (patient.email && patient.email.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const filteredAppointments = appointments.filter(appointment => {
    if (filterStatus === 'all') return true;
    return appointment.status === filterStatus;
  });

  // Format data for charts
  const appointmentsPerDay = [
    { day: 'Lun', count: stats.appointments_per_day?.monday || 0 },
    { day: 'Mar', count: stats.appointments_per_day?.tuesday || 0 },
    { day: 'Mer', count: stats.appointments_per_day?.wednesday || 0 },
    { day: 'Jeu', count: stats.appointments_per_day?.thursday || 0 },
    { day: 'Ven', count: stats.appointments_per_day?.friday || 0 }
  ];

  const appointmentStatusData = [
    { name: 'en_attente', value: stats.appointments_count?.en_attente || 0 },
    { name: 'Confirmés', value: stats.appointments_count?.valide || 0 },
    { name: 'Terminés', value: stats.appointments_count?.completed || 0 },
    { name: 'Annulés', value: stats.appointments_count?.annule || 0 }
  ];

  const COLORS = ['#ffc658', '#8884d8', '#82ca9d', '#ff8042'];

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

  const getTodaysAppointments = () => {
    const today = new Date().toISOString().split('T')[0];
    return appointments.filter(appointment => appointment.date === today);
  };

  const getUpcomingAppointments = () => {
    const today = new Date().toISOString().split('T')[0];
    return appointments.filter(appointment => appointment.date > today);
  };

  return (
    <>
      {/* Inject Bootstrap CSS */}
      <div dangerouslySetInnerHTML={{ __html: bootstrapCSS }} />
      
      <div className="d-flex">
        {/* Sidebar */}
        <div style={styles.sidebar}>
          <div className="p-3 d-flex justify-content-between align-items-center">
            {sidebarOpen && <h2 className="fs-5 fw-bold m-0">Espace Médecin</h2>}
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
                    ...(currentView === 'patients' ? styles.activeItem : {})
                  }}
                  onClick={() => setCurrentView('patients')}
                >
                  <Users size={20} className="me-3" />
                  {sidebarOpen && <span>Patients</span>}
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
                  <Stethoscope size={20} className="me-3" />
                  {sidebarOpen && <span>Consultations</span>}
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
                    ...(currentView === 'messages' ? styles.activeItem : {})
                  }}
                  onClick={() => setCurrentView('messages')}
                >
                  <MessageSquare size={20} className="me-3" />
                  {sidebarOpen && <span>Messages</span>}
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
                {currentView === 'dashboard' && 'Tableau de bord'}
                {currentView === 'appointments' && 'Gestion des rendez-vous'}
                {currentView === 'patients' && 'Liste des patients'}
                {currentView === 'consultations' && 'Historique des consultations'}
                {currentView === 'prescriptions' && 'Ordonnances prescrites'}
                {currentView === 'messages' && 'Messagerie'}
                {currentView === 'profile' && 'Mon profil'}
              </h1>
            </div>
            <div className="d-flex align-items-center">
              <button className="btn btn-sm btn-light position-relative me-3">
                <Bell size={20} />
                <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                  3
                </span>
              </button>
              <div className="d-flex align-items-center">
                <div className="bg-primary rounded-circle me-2 d-flex align-items-center justify-content-center" style={{ width: '32px', height: '32px' }}>
                  <User size={20} color="white" />
                </div>
                <span className="fw-medium">Dr. {doctor.nom || 'Médecin'}</span>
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
                        <h2 className="card-title fw-bold">Bonjour, Dr. {doctor.nom}</h2>
                        <p className="card-text text-secondary">Bienvenue dans votre espace médecin. Voici votre résumé de la journée.</p>
                      </div>
                    </div>

                    {/* Quick stats */}
                    <div className="row mb-4">
                      <div className="col-md-3 mb-3 mb-md-0">
                        <div className="card h-100">
                          <div className="card-body">
                            <div className="d-flex justify-content-between mb-2">
                              <h5 className="card-title text-muted fs-6">Rendez-vous aujourd'hui</h5>
                              <Calendar size={20} className="text-primary" />
                            </div>
                            <p className="fs-3 fw-bold">{getTodaysAppointments().length}</p>
                            <p className="text-primary m-0">
                              <small>{getTodaysAppointments().filter(a => a.status === 'confirmed').length} confirmés</small>
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="col-md-3 mb-3 mb-md-0">
                        <div className="card h-100">
                          <div className="card-body">
                            <div className="d-flex justify-content-between mb-2">
                              <h5 className="card-title text-muted fs-6">Consultations cette semaine</h5>
                              <Stethoscope size={20} className="text-success" />
                            </div>
                            <p className="fs-3 fw-bold">{stats.consultations_this_week || 0}</p>
                            <p className="text-success m-0">
                              <small>{stats.consultations_previous_week ? stats.consultations_this_week - stats.consultations_previous_week : 0} de plus que la semaine dernière</small>
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="col-md-3 mb-3 mb-md-0">
                        <div className="card h-100">
                          <div className="card-body">
                            <div className="d-flex justify-content-between mb-2">
                              <h5 className="card-title text-muted fs-6">Total patients</h5>
                              <Users size={20} className="text-info" />
                            </div>
                            <p className="fs-3 fw-bold">{patients.length}</p>
                            <p className="text-info m-0">
                              <small>{stats.new_patients_this_month || 0} nouveaux ce mois-ci</small>
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="col-md-3">
                        <div className="card h-100">
                          <div className="card-body">
                            <div className="d-flex justify-content-between mb-2">
                              <h5 className="card-title text-muted fs-6">Messages non lus</h5>
                              <MessageSquare size={20} className="text-warning" />
                            </div>
                            <p className="fs-3 fw-bold">{messages.filter(m => !m.read).length}</p>
                            <p className="text-warning m-0">
                              <small>Voir la messagerie</small>
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Charts */}
                    <div className="row mb-4">
                      <div className="col-md-8 mb-3 mb-md-0">
                        <div className="card h-100">
                          <div className="card-body">
                            <h5 className="card-title">Rendez-vous par jour de la semaine</h5>
                            <div style={styles.chartContainer}>
                              <ResponsiveContainer width="100%" height="100%">
                                <BarChart
                                  data={appointmentsPerDay}
                                  margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
                                >
                                  <CartesianGrid strokeDasharray="3 3" />
                                  <XAxis dataKey="day" />
                                  <YAxis />
                                  <Tooltip />
                                  <Legend />
                                  <Bar dataKey="count" name="Nombre de RDV" fill="#8884d8" />
                                </BarChart>
                              </ResponsiveContainer>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="col-md-4">
                        <div className="card h-100">
                          <div className="card-body">
                            <h5 className="card-title">Statut des rendez-vous</h5>
                            <div style={styles.chartContainer}>
                              <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                  <Pie
                                    data={appointmentStatusData}
                                    cx="50%"
                                    cy="50%"
                                    labelLine={false}
                                    label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                                    outerRadius={80}
                                    fill="#8884d8"
                                    dataKey="value"
                                  >
                                    {appointmentStatusData.map((entry, index) => (
                                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                  </Pie>
                                  <Tooltip />
                                </PieChart>
                              </ResponsiveContainer>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Today's appointments */}
                    <div className="card mb-4">
                      <div className="card-body">
                        <div className="d-flex justify-content-between align-items-center mb-3">
                          <h5 className="card-title mb-0">Rendez-vous d'aujourd'hui</h5>
                          <button 
                            className="btn btn-sm btn-primary"
                            onClick={() => setCurrentView('appointments')}
                          >
                            Voir tous les rendez-vous
                          </button>
                        </div>
                        <div className="table-responsive">
                          <table className="table table-hover">
                            <thead>
                              <tr>
                                <th>Heure</th>
                                <th>Patient</th>
                                <th>Motif</th>
                                <th>Statut</th>
                                <th>Actions</th>
                              </tr>
                            </thead>
                            <tbody>
                              {getTodaysAppointments().map(appointment => (
                                <tr key={appointment.id_medecin}>
                                  <td>{appointment.heure}</td>
                                  <td>
                                    <a href="#" onClick={() => fetchPatientDetails(appointment.id)}>
                                      {appointment.patient.nom}
                                    </a>
                                  </td>
                                  <td>{appointment.motif || 'Consultation'}</td>
                                  <td>{getStatusBadge(appointment.statut)}</td>
                                  <td>
                                    {appointment.statut === 'en_attente' && (
                                      <>
                                        <button 
                                          className="btn btn-sm btn-success me-1"
                                          onClick={() => handleAppointmentStatusChange(appointment.appointmentId, 'valide')}
                                        >
                                          Confirmer
                                        </button>
                                        <button 
                                          className="btn btn-sm btn-outline-danger"
                                          onClick={() => handleAppointmentStatusChange(appointment.id_medecin, 'annule')}
                                        >
                                          Annuler
                                        </button>
                                      </>
                                    )}
                                    {appointment.status === 'confirmed' && (
                                      <button 
                                        className="btn btn-sm btn-primary"
                                        onClick={() => handleStartConsultation(appointment)}
                                      >
                                        Démarrer consultation
                                      </button>
                                    )}
                                  </td>
                                </tr>
                              ))}
                              {getTodaysAppointments().length === 0 && (
                                <tr>
                                  <td colSpan="5" className="text-center">
                                    Aucun rendez-vous prévu aujourd'hui
                                  </td>
                                </tr>
                              )}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </div>

                    {/* Recent Messages */}
                    <div className="card">
                      <div className="card-body">
                        <div className="d-flex justify-content-between align-items-center mb-3">
                          <h5 className="card-title mb-0">Messages récents</h5>
                          <button 
                            className="btn btn-sm btn-primary"
                            onClick={() => setCurrentView('messages')}
                          >
                            Voir tous les messages
                          </button>
                        </div>
                        <div className="list-group">
                          {messages.slice(0, 3).map((message, index) => (
                            <a href="#" className="list-group-item list-group-item-action" key={index}>
                              <div className="d-flex w-100 justify-content-between">
                                <h6 className="mb-1">{message.patient_name}</h6>
                                <small>{new Date(message.created_at).toLocaleDateString('fr-FR')}</small>
                              </div>
                              <p className="mb-1 text-truncate">{message.content}</p>
                              {!message.read && <span className="badge bg-primary">Nouveau</span>}
                            </a>
                          ))}
                          {messages.length === 0 && (
                            <div className="text-center py-3">
                              <p className="text-muted">Aucun message récent</p>
                            </div>
                          )}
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
                        <h5 className="card-title mb-0">Gestion des rendez-vous</h5>
                        <div>
                          <button className="btn btn-outline-secondary dropdown-toggle me-2" type="button" data-bs-toggle="dropdown">
                            <Filter size={16} className="me-1" />
                            Filtrer: {filterStatus === 'all' ? 'Tous' : 
                                      filterStatus === 'en_attente' ? 'En attente' : 
                                      filterStatus === 'valide' ? 'Confirmés' : 
                                      filterStatus === 'completed' ? 'Terminés' : 'Annulés'}
                          </button>
                          <div className="dropdown-menu">
                            <a className="dropdown-item" href="#" onClick={() => setFilterStatus('all')}>Tous</a>
                            <a className="dropdown-item" href="#" onClick={() => setFilterStatus('en_attente')}>En attente</a>
                            <a className="dropdown-item" href="#" onClick={() => setFilterStatus('valide')}>Confirmés</a>
                            <a className="dropdown-item" href="#" onClick={() => setFilterStatus('completed')}>Terminés</a>
                            <a className="dropdown-item" href="#" onClick={() => setFilterStatus('annule')}>Annulés</a>
                          </div>
                          <button className="btn btn-outline-primary">
                            <Calendar size={16} className="me-1" />
                            Affichage calendrier
                          </button>
                        </div>
                      </div>

                      <div className="mb-3">
                        <ul className="nav nav-tabs">
                          <li className="nav-item">
                            <a className="nav-link active" href="#">Aujourd'hui</a>
                          </li>
                          
                        </ul>
                      </div>

                      <div className="table-responsive">
                        <table className="table table-hover">
                          <thead>
                            <tr>
                              <th>Date</th>
                              <th>Heure</th>
                              <th>Patient</th>
                              <th>Motif</th>
                              <th>Statut</th>
                              <th>Actions</th>
                            </tr>
                          </thead>
                          <tbody>
                            {filteredAppointments.map(appointment => (
                              <tr key={appointment.id}>
                                <td>{new Date(appointment.date).toLocaleDateString('fr-FR')}</td>
                                <td>{appointment.heure}</td>
                                <td>
                                  <a href="#" onClick={() => fetchPatientDetails(appointment.id_patient)}>
                                    {appointment.nom}
                                  </a>
                                </td>
                                <td>{appointment.motif || 'Consultation'}</td>
                                <td>{getStatusBadge(appointment.statut)}</td>
                                <td>
                                  {appointment.statut === 'en_attente' && (
                                    <>
                                      <button 
                                        className="btn btn-sm btn-success me-1"
                                        onClick={() => handleAppointmentStatusChange(appointment.id, 'valide')}
                                      >
                                        Confirmer
                                      </button>
                                      <button 
                                        className="btn btn-sm btn-outline-danger"
                                        onClick={() => handleAppointmentStatusChange(appointment.id, 'annule')}
                                      >
                                        Annuler
                                      </button>
                                    </>
                                  )}
                                  {appointment.statut === 'valide' && (
                                    <button 
                                      className="btn btn-sm btn-primary"
                                      onClick={() => handleStartConsultation(appointment)}
                                    >
                                      Démarrer consultation
                                    </button>
                                  )}
                                  {appointment.statut === 'completed' && (
                                    <button 
                                      className="btn btn-sm btn-info"
                                      onClick={() => setCurrentView('consultations')}
                                    >
                                      Voir consultation
                                    </button>
                                  )}
                                </td>
                              </tr>
                            ))}
                            {filteredAppointments.length === 0 && (
                              <tr>
                                <td colSpan="6" className="text-center">
                                  Aucun rendez-vous trouvé
                                </td>
                              </tr>
                            )}
                          </tbody>
                        </table>
                      </div>
                      
                      <nav>
                        <ul className="pagination justify-content-center">
                          <li className="page-item disabled">
                            <a className="page-link" href="#" tabIndex="-1">Précédent</a>
                          </li>
                          <li className="page-item active"><a className="page-link" href="#">1</a></li>
                          <li className="page-item"><a className="page-link" href="#">2</a></li>
                          <li className="page-item"><a className="page-link" href="#">3</a></li>
                          <li className="page-item">
                            <a className="page-link" href="#">Suivant</a>
                          </li>
                        </ul>
                      </nav>
                    </div>
                  </div>
                )}

                {/* Patients View */}
                {currentView === 'patients' && (
                  <div className="card">
                    <div className="card-body">
                      <div className="d-flex justify-content-between align-items-center mb-3">
                        <h5 className="card-title mb-0">Liste des patients</h5>
                        <button className="btn btn-primary">
                          <Plus size={16} className="me-1" />
                          Ajouter un patient
                        </button>
                      </div>

                      <div className="mb-3">
                        <div className="input-group">
                          <span className="input-group-text">
                            <Search size={18} />
                          </span>
                          <input 
                            type="text" 
                            className="form-control" 
                            placeholder="Rechercher un patient par nom ou email" 
                            value={searchTerm}
                            onChange={handleSearchPatients}
                          />
                        </div>
                      </div>

                      <div className="table-responsive">
                        <table className="table table-hover">
                          <thead>
                            <tr>
                              <th>Nom</th>
                              <th>Email</th>
                              <th>Dernière visite</th>
                              <th>Actions</th>
                            </tr>
                          </thead>
                          <tbody>
                            {filteredPatients.map(patient => (
                              <tr key={patient.id}>
                                <td>
                                  <a href="#" onClick={() => fetchPatientDetails(patient.id)}>
                                    {patient.nom}
                                  </a>
                                </td>
                                <td>{patient.email}</td>
                                <td>
                                  {patient.last_visit ? new Date(patient.last_visit).toLocaleDateString('fr-FR') : 'Jamais'}
                                </td>
                                <td>
                                  <div className="btn-group">
                                    <button 
                                      className="btn btn-sm btn-outline-primary"
                                      onClick={() => fetchPatientDetails(patient.id)}
                                    >
                                      Détails
                                    </button>
                                    <button className="btn btn-sm btn-outline-success">
                                      RDV
                                    </button>
                                    <button className="btn btn-sm btn-outline-secondary">
                                      Message
                                    </button>
                                  </div>
                                </td>
                              </tr>
                            ))}
                            {filteredPatients.length === 0 && (
                              <tr>
                                <td colSpan="5" className="text-center">
                                  Aucun patient trouvé
                                </td>
                              </tr>
                            )}
                          </tbody>
                        </table>
                      </div>
                      
                      <nav>
                        <ul className="pagination justify-content-center">
                          <li className="page-item disabled">
                            <a className="page-link" href="#" tabIndex="-1">Précédent</a>
                          </li>
                          <li className="page-item active"><a className="page-link" href="#">1</a></li>
                          <li className="page-item"><a className="page-link" href="#">2</a></li>
                          <li className="page-item"><a className="page-link" href="#">3</a></li>
                          <li className="page-item">
                            <a className="page-link" href="#">Suivant</a>
                          </li>
                        </ul>
                      </nav>
                    </div>
                  </div>
                )}

                {/* Consultations View */}
                {currentView === 'consultations' && (
                  <div className="card">
                    <div className="card-body">
                      <div className="d-flex justify-content-between align-items-center mb-3">
                        <h5 className="card-title mb-0">Historique des consultations</h5>
                        <div>
                          <button className="btn btn-outline-secondary me-2">
                            <Filter size={16} className="me-1" />
                            Filtrer
                          </button>
                          <button className="btn btn-outline-primary">
                            <Download size={16} className="me-1" />
                            Exporter
                          </button>
                        </div>
                      </div>

                      <div className="table-responsive">
                        <table className="table table-hover">
                          <thead>
                            <tr>
                              <th>Date</th>
                              <th>Patient</th>
                              <th>Motif</th>
                              <th>Diagnostic</th>
                              <th>Suivi</th>
                              <th>Actions</th>
                            </tr>
                          </thead>
                          <tbody>
                            {consultations.map(consultation => (
                              <tr key={consultation.id}>
                                <td>{new Date(consultation.date).toLocaleDateString('fr-FR')}</td>
                                <td>
                                  <a href="#" onClick={() => fetchPatientDetails(consultation.patient_id)}>
                                    {consultation.patient_name}
                                  </a>
                                </td>
                                <td>{consultation.reason}</td>
                                <td>{consultation.diagnosis}</td>
                                <td>
                                  {consultation.follow_up_needed ? (
                                    <span className="badge bg-warning">
                                      Suivi le {new Date(consultation.follow_up_date).toLocaleDateString('fr-FR')}
                                    </span>
                                  ) : (
                                    <span className="badge bg-success">Non nécessaire</span>
                                  )}
                                </td>
                                <td>
                                  <div className="btn-group">
                                    <button className="btn btn-sm btn-outline-primary">
                                      Détails
                                    </button>
                                    <button className="btn btn-sm btn-outline-success">
                                      Ordonnance
                                    </button>
                                  </div>
                                </td>
                              </tr>
                            ))}
                            {consultations.length === 0 && (
                              <tr>
                                <td colSpan="6" className="text-center">
                                  Aucune consultation enregistrée
                                </td>
                              </tr>
                            )}
                          </tbody>
                        </table>
                      </div>
                      
                      <nav>
                        <ul className="pagination justify-content-center">
                          <li className="page-item disabled">
                            <a className="page-link" href="#" tabIndex="-1">Précédent</a>
                          </li>
                          <li className="page-item active"><a className="page-link" href="#">1</a></li>
                          <li className="page-item"><a className="page-link" href="#">2</a></li>
                          <li className="page-item"><a className="page-link" href="#">3</a></li>
                          <li className="page-item">
                            <a className="page-link" href="#">Suivant</a>
                          </li>
                        </ul>
                      </nav>
                    </div>
                  </div>
                )}

                {/* Prescriptions View */}
                {currentView === 'prescriptions' && (
                  <div className="card">
                    <div className="card-body">
                      <div className="d-flex justify-content-between align-items-center mb-3">
                        <h5 className="card-title mb-0">Ordonnances prescrites</h5>
                        <div>
                          <button className="btn btn-outline-secondary me-2">
                            <Filter size={16} className="me-1" />
                            Filtrer
                          </button>
                          <button className="btn btn-outline-primary">
                            <Download size={16} className="me-1" />
                            Exporter
                          </button>
                        </div>
                      </div>

                      <div className="table-responsive">
                        <table className="table table-hover">
                          <thead>
                            <tr>
                              <th>Date</th>
                              <th>Patient</th>
                              <th>Médicaments</th>
                              <th>Durée</th>
                              <th>Actions</th>
                            </tr>
                          </thead>
                          <tbody>
                            {prescriptions.map(prescription => (
                              <tr key={prescription.id}>
                                <td>{new Date(prescription.date).toLocaleDateString('fr-FR')}</td>
                                <td>
                                  <a href="#" onClick={() => fetchPatientDetails(prescription.patient_id)}>
                                    {prescription.patient_name}
                                  </a>
                                </td>
                                <td>
                                  {prescription.medications?.slice(0, 2).map((med, i) => (
                                    <span key={i} className="badge bg-light text-dark me-1">
                                      {med.name}
                                    </span>
                                  ))}
                                  {prescription.medications?.length > 2 && (
                                    <span className="badge bg-light text-dark">
                                      +{prescription.medications.length - 2} autres
                                    </span>
                                  )}
                                </td>
                                <td>{prescription.duration} jours</td>
                                <td>
                                  <div className="btn-group">
                                    <button className="btn btn-sm btn-outline-primary">
                                      Voir
                                    </button>
                                    <button className="btn btn-sm btn-outline-success">
                                      Imprimer
                                    </button>
                                    <button className="btn btn-sm btn-outline-secondary">
                                      Renouveler
                                    </button>
                                  </div>
                                </td>
                              </tr>
                            ))}
                            {prescriptions.length === 0 && (
                              <tr>
                                <td colSpan="5" className="text-center">
                                  Aucune ordonnance enregistrée
                                </td>
                              </tr>
                            )}
                          </tbody>
                        </table>
                      </div>
                      
                      <nav>
                        <ul className="pagination justify-content-center">
                          <li className="page-item disabled">
                            <a className="page-link" href="#" tabIndex="-1">Précédent</a>
                          </li>
                          <li className="page-item active"><a className="page-link" href="#">1</a></li>
                          <li className="page-item"><a className="page-link" href="#">2</a></li>
                          <li className="page-item"><a className="page-link" href="#">3</a></li>
                          <li className="page-item">
                            <a className="page-link" href="#">Suivant</a>
                          </li>
                        </ul>
                      </nav>
                    </div>
                  </div>
                )}

                {/* Messages View */}
                {currentView === 'messages' && (
                  <div className="card">
                    <div className="card-body">
                      <h5 className="card-title mb-3">Messagerie</h5>
                      
                      <div className="row">
                        <div className="col-md-4 mb-3 mb-md-0">
                          <div className="card">
                            <div className="card-header bg-light">
                              <div className="input-group">
                                <input type="text" className="form-control" placeholder="Rechercher un message" />
                                <button className="btn btn-outline-secondary" type="button">
                                  <Search size={16} />
                                </button>
                              </div>
                            </div>
                            <div className="list-group list-group-flush" style={{ height: '400px', overflowY: 'auto' }}>
                              {messages.map((message, index) => (
                                <a 
                                  href="#" 
                                  className={`list-group-item list-group-item-action ${index === 0 ? 'active' : ''}`} 
                                  key={message.id}
                                >
                                  <div className="d-flex w-100 justify-content-between">
                                    <h6 className="mb-1">{message.patient_name}</h6>
                                    <small>{new Date(message.created_at).toLocaleDateString('fr-FR')}</small>
                                  </div>
                                  <p className="mb-1 text-truncate">{message.content}</p>
                                  {!message.read && <span className="badge bg-primary">Nouveau</span>}
                                </a>
                              ))}
                              {messages.length === 0 && (
                                <div className="text-center py-3">
                                  <p className="text-muted">Aucun message</p>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                        <div className="col-md-8">
                          <div className="card">
                            <div className="card-header bg-light">
                              <div className="d-flex justify-content-between align-items-center">
                                <div>
                                  <h6 className="mb-0">{messages[0]?.patient_name || 'Aucun message sélectionné'}</h6>
                                  <small className="text-muted">Dernier message: {messages[0]?.created_at ? new Date(messages[0].created_at).toLocaleDateString('fr-FR') : '-'}</small>
                                </div>
                                <div>
                                  <button className="btn btn-outline-secondary btn-sm me-2">
                                    <User size={16} className="me-1" />
                                    Profil
                                  </button>
                                  <button className="btn btn-outline-primary btn-sm">
                                    <Calendar size={16} className="me-1" />
                                    RDV
                                  </button>
                                </div>
                              </div>
                            </div>
                            <div className="card-body" style={{ height: '300px', overflowY: 'auto' }}>
                              {messages.length > 0 ? (
                                <div className="chat-messages">
                                  <div className="message received">
                                    <div className="message-content">
                                      <p>{messages[0]?.content || ''}</p>
                                      <small className="text-muted">{messages[0]?.created_at ? new Date(messages[0].created_at).toLocaleTimeString('fr-FR') : ''}</small>
                                    </div>
                                  </div>
                                  <div className="message sent">
                                    <div className="message-content">
                                      <p>Bonjour, merci pour votre message. Je vais vérifier votre dossier et revenir vers vous rapidement.</p>
                                      <small className="text-muted">14:30</small>
                                    </div>
                                  </div>
                                </div>
                              ) : (
                                <div className="text-center py-5">
                                  <p className="text-muted">Sélectionnez une conversation pour afficher les messages</p>
                                </div>
                              )}
                            </div>
                            <div className="card-footer bg-light">
                              <div className="input-group">
                                <input type="text" className="form-control" placeholder="Tapez votre message..." />
                                <button className="btn btn-primary" type="button">Envoyer</button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Profile View */}
                {currentView === 'profile' && (
                  <div className="row">
                    <div className="col-md-4 mb-3 mb-md-0">
                      <div className="card">
                        <div className="card-body text-center">
                          <div className="mb-3">
                            <div className="bg-primary rounded-circle mx-auto d-flex align-items-center justify-content-center" style={{ width: '100px', height: '100px' }}>
                            {doctor.photo && (
        <img
          src={`http://localhost:8000/storage/${doctor.photo}`}
          alt="Photo du médecin"
          style={{ width: '100px', height: '100px', borderRadius:50 }}
        />
      )}
                            </div>
                          </div>
                          <h5 className="card-title">Dr. {doctor.nom}</h5>
                          <p className="card-text text-muted">{doctor.specialite}</p>
                          <div className="d-flex justify-content-center">
                            <button className="btn btn-outline-primary me-2">
                              <FileText size={16} className="me-1" />
                              Éditer profil
                            </button>
                            <button className="btn btn-outline-secondary">
                              <Settings size={16} className="me-1" />
                              Paramètres
                            </button>
                          </div>
                        </div>
                        <div className="list-group list-group-flush">
                          <div className="list-group-item d-flex justify-content-between align-items-center">
                            <span>Consultations</span>
                            <span className="badge bg-primary rounded-pill">{stats.consultations_total || 0}</span>
                          </div>
                          <div className="list-group-item d-flex justify-content-between align-items-center">
                            <span>Patients</span>
                            <span className="badge bg-primary rounded-pill">{patients.length}</span>
                          </div>
                          <div className="list-group-item d-flex justify-content-between align-items-center">
                            <span>Ordonnances</span>
                            <span className="badge bg-primary rounded-pill">{prescriptions.length}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-md-8">
                      <div className="card mb-3">
                        <div className="card-body">
                          <h5 className="card-title">Informations personnelles</h5>
                          <form>
                            <div className="row mb-3">
                              <div className="col-md-6">
                                <label className="form-label">Nom complet</label>
                                <input type="text" className="form-control" defaultValue={doctor.nom} />
                              </div>
                              <div className="col-md-6">
                                <label className="form-label">Email</label>
                                <input type="email" className="form-control" defaultValue={doctor.email} />
                              </div>
                            </div>
                            <div className="row mb-3">
                              <div className="col-md-6">
                                <label className="form-label">Téléphone</label>
                                <input type="tel" className="form-control" defaultValue={doctor.telephone} />
                              </div>
                              <div className="col-md-6">
                                <label className="form-label">Spécialité</label>
                                <input type="text" className="form-control" defaultValue={doctor.specialite} />
                              </div>
                            </div>
                            <button type="submit" className="btn btn-primary">Enregistrer les modifications</button>
                          </form>
                        </div>
                      </div>
                      
                      <div className="card">
                        <div className="card-body">
                          <h5 className="card-title">Horaires de consultation</h5>
                          <div className="table-responsive">
                            <table className="table">
                              <thead>
                                <tr>
                                  <th>Jour</th>
                                  <th>Matin</th>
                                  <th>Après-midi</th>
                                  <th>Actions</th>
                                </tr>
                              </thead>
                              <tbody>
                                <tr>
                                  <td>Lundi</td>
                                  <td>08:00 - 12:00</td>
                                  <td>14:00 - 18:00</td>
                                  <td>
                                    <button className="btn btn-sm btn-outline-primary">Modifier</button>
                                  </td>
                                </tr>
                                <tr>
                                  <td>Mardi</td>
                                  <td>08:00 - 12:00</td>
                                  <td>14:00 - 18:00</td>
                                  <td>
                                    <button className="btn btn-sm btn-outline-primary">Modifier</button>
                                  </td>
                                </tr>
                                <tr>
                                  <td>Mercredi</td>
                                  <td>08:00 - 12:00</td>
                                  <td>-</td>
                                  <td>
                                    <button className="btn btn-sm btn-outline-primary">Modifier</button>
                                  </td>
                                </tr>
                                <tr>
                                  <td>Jeudi</td>
                                  <td>08:00 - 12:00</td>
                                  <td>14:00 - 18:00</td>
                                  <td>
                                    <button className="btn btn-sm btn-outline-primary">Modifier</button>
                                  </td>
                                </tr>
                                <tr>
                                  <td>Vendredi</td>
                                  <td>08:00 - 12:00</td>
                                  <td>14:00 - 17:00</td>
                                  <td>
                                    <button className="btn btn-sm btn-outline-primary">Modifier</button>
                                  </td>
                                </tr>
                              </tbody>
                            </table>
                          </div>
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

      {/* Patient Details Modal */}
      {showPatientModal && patientDetails && (
        <div className="modal show" style={{ display: 'block', backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-lg">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Détails du patient</h5>
                <button type="button" className="btn-close" onClick={() => setShowPatientModal(false)}></button>
              </div>
              <div className="modal-body">
                <div className="row">
                  <div className="col-md-4 text-center mb-3">
                    <div className="bg-light rounded-circle mx-auto d-flex align-items-center justify-content-center" style={{ width: '100px', height: '100px' }}>
                      <User size={50} color="#6c757d" />
                    </div>
                    <h5 className="mt-2">{patientDetails.name}</h5>
                    <p className="text-muted">
                      {patientDetails.age} ans - {patientDetails.gender === 'male' ? 'Homme' : 'Femme'}
                    </p>
                    <div className="d-flex justify-content-center mt-2">
                      <button className="btn btn-sm btn-outline-primary me-2">
                        <Calendar size={16} className="me-1" />
                        Nouveau RDV
                      </button>
                      <button className="btn btn-sm btn-outline-secondary">
                        <MessageSquare size={16} className="me-1" />
                        Message
                      </button>
                    </div>
                  </div>
                  <div className="col-md-8">
                    <ul className="nav nav-tabs">
                      <li className="nav-item">
                        <a className="nav-link active" href="#">Informations</a>
                      </li>
                      <li className="nav-item">
                        <a className="nav-link" href="#">Consultations</a>
                      </li>
                      <li className="nav-item">
                        <a className="nav-link" href="#">Ordonnances</a>
                      </li>
                      <li className="nav-item">
                        <a className="nav-link" href="#">Historique médical</a>
                      </li>
                    </ul>
                    <div className="mt-3">
                      <div className="mb-3">
                        <h6>Informations de contact</h6>
                        <div className="row">
                          <div className="col-md-6">
                            <p><strong>Email:</strong> {patientDetails.email}</p>
                            <p><strong>Téléphone:</strong> {patientDetails.phone}</p>
                          </div>
                          <div className="col-md-6">
                            <p><strong>Adresse:</strong> {patientDetails.address}</p>
                            <p><strong>Assurance:</strong> {patientDetails.insurance}</p>
                          </div>
                        </div>
                      </div>
                      <div className="mb-3">
                        <h6>Informations médicales</h6>
                        <div className="row">
                          <div className="col-md-6">
                            <p><strong>Groupe sanguin:</strong> {patientDetails.blood_type || 'Non renseigné'}</p>
                            <p><strong>Allergies:</strong> {patientDetails.allergies || 'Aucune'}</p>
                          </div>
                          <div className="col-md-6">
                            <p><strong>Maladies chroniques:</strong> {patientDetails.chronic_diseases || 'Aucune'}</p>
                            <p><strong>Traitements en cours:</strong> {patientDetails.current_treatments || 'Aucun'}</p>
                          </div>
                        </div>
                      </div>
                      <div>
                        <h6>Notes</h6>
                        <p>{patientDetails.notes || 'Aucune note pour ce patient.'}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="modal-footer">
              <button type="button" className="btn btn-secondary" onClick={() => setShowPatientModal(false)}>Fermer</button>
                <button type="button" className="btn btn-primary">Modifier les informations</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Consultation Modal */}
      {showConsultationModal && selectedAppointment && (
        <div className="modal show" style={{ display: 'block', backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-lg">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Nouvelle consultation</h5>
                <button type="button" className="btn-close" onClick={() => setShowConsultationModal(false)}></button>
              </div>
              <div className="modal-body">
                <div className="alert alert-info">
                  <div className="d-flex align-items-center">
                    <User size={20} className="me-2" />
                    <div>
                      <strong>Patient:</strong> {selectedAppointment.patient_name}
                      <span className="ms-3"><strong>Date:</strong> {new Date(selectedAppointment.date).toLocaleDateString('fr-FR')} à {selectedAppointment.time}</span>
                    </div>
                  </div>
                </div>

                <form onSubmit={handleConsultationSubmit}>
                  <div className="mb-3">
                    <label className="form-label">Motif de la consultation</label>
                    <input 
                      type="text" 
                      className="form-control" 
                      value={consultationData.reason} 
                      onChange={(e) => setConsultationData({...consultationData, reason: e.target.value})}
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Symptômes décrits</label>
                    <textarea 
                      className="form-control" 
                      rows="3"
                      value={consultationData.symptoms}
                      onChange={(e) => setConsultationData({...consultationData, symptoms: e.target.value})}
                      required
                    ></textarea>
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Diagnostic</label>
                    <textarea 
                      className="form-control" 
                      rows="3"
                      value={consultationData.diagnosis}
                      onChange={(e) => setConsultationData({...consultationData, diagnosis: e.target.value})}
                      required
                    ></textarea>
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Traitement recommandé</label>
                    <textarea 
                      className="form-control" 
                      rows="3"
                      value={consultationData.treatment}
                      onChange={(e) => setConsultationData({...consultationData, treatment: e.target.value})}
                      required
                    ></textarea>
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Notes complémentaires</label>
                    <textarea 
                      className="form-control" 
                      rows="2"
                      value={consultationData.notes}
                      onChange={(e) => setConsultationData({...consultationData, notes: e.target.value})}
                    ></textarea>
                  </div>
                  <div className="mb-3 form-check">
                    <input 
                      type="checkbox" 
                      className="form-check-input" 
                      id="follow_up_needed"
                      checked={consultationData.follow_up_needed}
                      onChange={(e) => setConsultationData({...consultationData, follow_up_needed: e.target.checked})}
                    />
                    <label className="form-check-label" htmlFor="follow_up_needed">Suivi nécessaire</label>
                  </div>
                  {consultationData.follow_up_needed && (
                    <div className="mb-3">
                      <label className="form-label">Date de suivi recommandée</label>
                      <input 
                        type="date" 
                        className="form-control"
                        value={consultationData.follow_up_date}
                        onChange={(e) => setConsultationData({...consultationData, follow_up_date: e.target.value})}
                        required
                      />
                    </div>
                  )}
                  <div className="d-flex justify-content-between">
                    <button type="button" className="btn btn-outline-primary">
                      Créer une ordonnance
                    </button>
                    <div>
                      <button type="button" className="btn btn-secondary me-2" onClick={() => setShowConsultationModal(false)}>Annuler</button>
                      <button type="submit" className="btn btn-primary">Enregistrer la consultation</button>
                    </div>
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

export default Medecindashboard;