import { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { PieChart, Pie, Cell } from 'recharts';
import { Bell, User, Settings, Menu, Check, X } from 'lucide-react';
import axios from 'axios';

// Couleurs pour les graphiques
const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

function AdminDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [doctors, setDoctors] = useState([]);
  const [patients, setPatients] = useState([]);
  const [stats, setStats] = useState({
    totalDoctors: 0,
    pendingDoctors: 0,
    validatedDoctors: 0,
    rejectedDoctors: 0,
    //pendingDoctors: 0,
    totalPatients: 0

  });
  const [loading, setLoading] = useState(true);
  const [currentView, setCurrentView] = useState('dashboard');
  const [confirmModalVisible, setConfirmModalVisible] = useState(false);
  const [currentDoctor, setCurrentDoctor] = useState(null);
  const [actionType, setActionType] = useState('');

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    
    setLoading(true);
    try {
      // Requêtes parallèles pour les données
      const [statsRes, doctorsRes, patientsRes] = await Promise.all([
        axios.get('/api/admin/statistics', {
        //   headers: { 'Authorization': `Bearer ${localStorage.getItem('admin_token')}` }
        }),
        axios.get('http://localhost:8000/api/medecins', {
        //  headers: { 'Authorization': `Bearer ${localStorage.getItem('admin_token')}` }
        
        }),


        axios.get('http://localhost:8000/api/patients', {
        //   headers: { 'Authorization': `Bearer ${localStorage.getItem('admin_token')}` }
        })
      ]);
      

      // Calculer les statistiques supplémentaires
      const allDoctors = doctorsRes.data || [];
      const validatedCount = allDoctors.filter(doc => doc.statut === 'valide').length;
      const rejectedCount = allDoctors.filter(doc => doc.statut === 'rejete').length;
      const pendingCount = allDoctors.filter(doc => doc.statut === 'en_attente').length;
      //const patientss = patientsRes.filter(pat=> pat.role='patient').length;

      setStats({
        ...statsRes.data,
        validatedDoctors: validatedCount,
        rejectedDoctors: rejectedCount,
        pendingDoctors: pendingCount,
        //totalPatients:patientss
      });
      
      setDoctors(allDoctors);
      setPatients(patientsRes.data || []);
      setLoading(false);
    } catch (error) {
      console.error('Erreur lors du chargement des données:', error);
      setLoading(false);
    }
  };

  const handleStatusChange = async () => {
    try {
      setLoading(true);
      await axios.post(`http://localhost:8000/api/medecins/valider/${currentDoctor.id_medecin}`, null, {
        // headers: {
        //   'Authorization': `Bearer ${localStorage.getItem('admin_token')}`
        // }
      });
      
      
      setConfirmModalVisible(false);
      fetchDashboardData(); // Recharger toutes les données
    } catch (error) {
      console.error('Erreur lors de la mise à jour du statut:', error);
      setLoading(false);
    }
  };

  const showConfirmModal = (doctor, action) => {
    setCurrentDoctor(doctor);
    setActionType(action);
    setConfirmModalVisible(true);
  };

  // Données pour le graphique de répartition des médecins
  const doctorStatusData = [
    { name: 'En attente', value: stats.pendingDoctors },
    { name: 'Validés', value: stats.validatedDoctors },
    { name: 'Rejetés', value: stats.rejectedDoctors }
  ];

  // Inclure Bootstrap CSS
  const bootstrapCSS = `
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0-alpha1/dist/css/bootstrap.min.css" rel="stylesheet">
  `;
  
  // Styles inline pour les éléments qui utilisaient Tailwind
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
      backgroundColor: '#1e3a8a'
    },
    hoverItem: {
      backgroundColor: '#2563eb'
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
  const logo = {
    url :'src/images/Group 5.png',
    alt :'logo',
  }

  // Fonction pour déterminer la classe de badge selon le statut
  const getStatusBadge = (status) => {
    switch (status) {
      case 'en_attente':
        return <span className="badge bg-warning text-dark">En attente</span>;
      case 'valide':
        return <span className="badge bg-success">Validé</span>;
      case 'rejete':
        return <span className="badge bg-danger">Rejeté</span>;
      default:
        return <span className="badge bg-secondary">Inconnu</span>;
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
            {sidebarOpen && <h2 className="fs-5 fw-bold m-0"><img src={logo.url}/>Administrateur</h2>}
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
                  <span className="me-3">📊</span>
                  {sidebarOpen && <span>Tableau de bord</span>}
                </a>
              </li>
              <li className="nav-item">
                <a 
                  className="nav-link text-white" 
                  href="#"
                  style={{
                    ...styles.sidebarItem, 
                    ...(currentView === 'doctors' ? styles.activeItem : {})
                  }}
                  onClick={() => setCurrentView('doctors')}
                >
                  <span className="me-3">👨‍⚕️</span>
                  {sidebarOpen && <span>Médecins</span>}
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
                  <span className="me-3">🏥</span>
                  {sidebarOpen && <span>Patients</span>}
                </a>
              </li>
              <li className="nav-item">
                <a 
                  className="nav-link text-white" 
                  href="#"
                  style={styles.sidebarItem}
                >
                  <span className="me-3">⚙️</span>
                  {sidebarOpen && <span>Paramètres</span>}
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
                {currentView === 'doctors' && 'Gestion des médecins'}
                {currentView === 'patients' && 'Gestion des patients'}
              </h1>
            </div>
            <div className="d-flex align-items-center">
              <button className="btn btn-sm btn-light me-2">
                <Bell size={20} />
              </button>
              <button className="btn btn-sm btn-light me-3">
                <Settings size={20} />
              </button>
              <div className="d-flex align-items-center">
                <User size={20} className="me-2" />
                <span className="fw-medium">Admin</span>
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
                    {/* Card stats */}
                    <div className="row mb-4">
                      <div className="col-md-3 mb-3 mb-md-0">
                        <div className="card h-100">
                          <div className="card-body">
                            <h5 className="card-title text-muted fs-6">Total médecins</h5>
                            <p className="fs-3 fw-bold">{stats.totalDoctors}</p>
                            <p className="text-primary m-0">
                              {stats.pendingDoctors} <span className="text-muted fs-6">en attente</span>
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="col-md-3 mb-3 mb-md-0">
                        <div className="card h-100">
                          <div className="card-body">
                            <h5 className="card-title text-muted fs-6">Médecins validés</h5>
                            <p className="fs-3 fw-bold">{stats.validatedDoctors}</p>
                            <p className="text-success m-0">
                              {/* {stats.validatedDoctors > 0 
                                ? `${Math.round((stats.validatedDoctors / stats.totalDoctors) * 100)}%` 
                                : '0%'}  */}
                              <span className="text-muted fs-6">au total</span>
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="col-md-3 mb-3 mb-md-0">
                        <div className="card h-100">
                          <div className="card-body">
                            <h5 className="card-title text-muted fs-6">Total patients</h5>
                            <p className="fs-3 fw-bold">{stats.totalPatients}</p>
                            <p className="text-info m-0">
                              <span className="text-muted fs-6">utilisateurs enregistrés</span>
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="col-md-3">
                        <div className="card h-100">
                          <div className="card-body">
                            <h5 className="card-title text-muted fs-6">Taux d'approbation</h5>
                            <p className="fs-3 fw-bold">
                              {stats.totalDoctors > 0 
                                ? `${Math.round((stats.validatedDoctors / stats.totalDoctors) * 100)}%` 
                                : '0%'}
                            </p>
                            <p className="text-success m-0">
                              <span className="text-muted fs-6">des médecins</span>
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Charts */}
                    <div className="row mb-4">
                      <div className="col-lg-6 mb-4 mb-lg-0">
                        <div className="card h-100">
                          <div className="card-body">
                            <h5 className="card-title mb-3">Répartition des médecins</h5>
                            <div style={styles.chartContainer}>
                              <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                  <Pie
                                    data={doctorStatusData}
                                    cx="50%"
                                    cy="50%"
                                    labelLine={false}
                                    outerRadius={80}
                                    fill="#8884d8"
                                    dataKey="value"
                                    label={({name, percent}) => `${name} ${(percent * 100).toFixed(0)}%`}
                                  >
                                    {doctorStatusData.map((entry, index) => (
                                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                  </Pie>
                                  <Tooltip />
                                  <Legend />
                                </PieChart>
                              </ResponsiveContainer>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="col-lg-6">
                        <div className="card h-100">
                          <div className="card-body">
                            <h5 className="card-title mb-3">Médecins en attente de validation</h5>
                            <div className="table-responsive">
                              <table className="table table-hover">
                                <thead>
                                  <tr>
                                    <th>ID</th>
                                    <th>Nom</th>
                                    <th>Téléphone</th>
                                    <th>Spécialité</th>
                                    <th>Actions</th>
                                  </tr>
                                </thead>
                                <tbody>
                                  {doctors
                                    .filter(doctor => doctor.statut === 'en_attente')
                                    .slice(0, 4) // Limiter à 4 pour l'aperçu
                                    .map(doctor => (
                                      <tr key={doctor.id_medecin}>
                                        <td>
                                            {doctor.id_medecin}</td>
                                        <td>{doctor.nom}</td>
                                        <td>{doctor.telephone}</td>
                                        <td>{doctor.specialite}</td>
                                        <td>
                                          <button 
                                            className="btn btn-sm btn-success me-2"
                                            onClick={() => showConfirmModal(doctor, 'valide')}
                                          >
                                            <Check size={16} />
                                          </button>
                                          <button 
                                            className="btn btn-sm btn-danger"
                                            onClick={() => showConfirmModal(doctor, 'rejete')}
                                          >
                                            <X size={16} />
                                          </button>
                                        </td>
                                      </tr>
                                    ))}
                                  {doctors.filter(doctor => doctor.statut === 'en_attente').length === 0 && (
                                    <tr>
                                      <td colSpan="4" className="text-center">
                                        Aucun médecin en attente
                                      </td>
                                    </tr>
                                  )}
                                </tbody>
                              </table>
                              {doctors.filter(doctor => doctor.statut === 'en_attente').length > 4 && (
                                <div className="text-center mt-2">
                                  <button 
                                    className="btn btn-sm btn-primary"
                                    onClick={() => setCurrentView('doctors')}
                                  >
                                    Voir tous les médecins en attente
                                  </button>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Recent patients */}
                    <div className="row">
                      <div className="col-12">
                        <div className="card">
                          <div className="card-body">
                            <h5 className="card-title mb-3">Patients récemment inscrits</h5>
                            <div className="table-responsive">
                              <table className="table table-hover">
                                <thead>
                                  <tr>
                                    <th>ID</th>
                                    <th>Nom</th>
                                    <th>Email</th>
                                    <th>Date d'inscription</th>
                                  </tr>
                                </thead>
                                <tbody>
                                  {patients.slice(0, 5).map(patient => (
                                    <tr key={patient.id}>
                                      <td>#{patient.id}</td>
                                      <td>{patient.nom}</td>
                                      <td>{patient.email}</td>
                                      <td>{new Date(patient.created_at).toLocaleDateString('fr-FR')}</td>
                                    </tr>
                                  ))}
                                  {patients.length === 0 && (
                                    <tr>
                                      <td colSpan="5" className="text-center">
                                        Aucun patient inscrit
                                      </td>
                                    </tr>
                                  )}
                                </tbody>
                              </table>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </>
                )}

                {/* Doctors View */}
                {currentView === 'doctors' && (
                  <div className="card">
                    <div className="card-body">
                      <div className="d-flex justify-content-between align-items-center mb-3">
                        <h5 className="card-title mb-0">Liste des médecins</h5>
                        <div className="btn-group">
                          <button 
                            className="btn btn-outline-primary btn-sm" 
                            onClick={() => fetchDashboardData()}
                          >
                            Rafraîchir
                          </button>
                        </div>
                      </div>

                      <div className="table-responsive">
                        <table className="table table-hover">
                          <thead>
                            <tr>
                              <th>ID</th>
                              <th>Nom</th>
                              <th>Email</th>
                              <th>Spécialité</th>
                              <th>Statut</th>
                              <th>Actions</th>
                            </tr>
                          </thead>
                          <tbody>
                            {doctors.map(doctor => (
                              <tr key={doctor.id_medecin}>
                                <td>#{doctor.id_medecin}</td>
                                <td>{doctor.nom}</td>
                                <td>{doctor.email}</td>
                                <td>{doctor.specialite}</td>
                                <td>{getStatusBadge(doctor.statut)}</td>
                                <td>
                                  {doctor.statut === 'en_attente' && (
                                    <>
                                      <button 
                                        className="btn btn-sm btn-success me-2"
                                        onClick={() => showConfirmModal(doctor, 'valide')}
                                      >
                                        Valider
                                      </button>
                                      <button 
                                        className="btn btn-sm btn-danger"
                                        onClick={() => showConfirmModal(doctor, 'rejete')}
                                      >
                                        Rejeter
                                      </button>
                                    </>
                                  )}
                                  {doctor.statut === 'rejete' && (
                                    <button 
                                      className="btn btn-sm btn-outline-success"
                                      onClick={() => showConfirmModal(doctor, 'valide')}
                                    >
                                      Réactiver
                                    </button>
                                  )}
                                  {doctor.statut === 'valide' && (
                                    <button 
                                      className="btn btn-sm btn-outline-danger"
                                      onClick={() => showConfirmModal(doctor, 'rejete')}
                                    >
                                      Suspendre
                                    </button>
                                  )}
                                </td>
                              </tr>
                            ))}
                            {doctors.length === 0 && (
                              <tr>
                                <td colSpan="6" className="text-center">
                                  Aucun médecin trouvé
                                </td>
                              </tr>
                            )}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                )}

                {/* Patients View */}
                {currentView === 'patients' && (
                  <div className="card">
                    <div className="card-body">
                      <div className="d-flex justify-content-between align-items-center mb-3">
                        <h5 className="card-title mb-0">Liste des patients</h5>
                        <div className="btn-group">
                          <button 
                            className="btn btn-outline-primary btn-sm" 
                            onClick={() => fetchDashboardData()}
                          >
                            Rafraîchir
                          </button>
                        </div>
                      </div>

                      <div className="table-responsive">
                        <table className="table table-hover">
                          <thead>
                            <tr>
                              <th>ID</th>
                              <th>Nom</th>
                              <th>Email</th>
                              <th>Date d'inscription</th>
                              <th>Actions</th>
                            </tr>
                          </thead>
                          <tbody>
                            {patients.map(patient => (
                              <tr key={patient.id}>
                                <td>#{patient.id}</td>
                                <td>{patient.nom}</td>
                                <td>{patient.email}</td>
                                <td>{new Date(patient.created_at).toLocaleDateString('fr-FR')}</td>
                                <td>
                                  <button className="btn btn-sm btn-primary">
                                    Détails
                                  </button>
                                </td>
                              </tr>
                            ))}
                            {patients.length === 0 && (
                              <tr>
                                <td colSpan="6" className="text-center">
                                  Aucun patient trouvé
                                </td>
                              </tr>
                            )}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                )}

                {/* Confirmation Modal */}
                {confirmModalVisible && (
                  <div className="modal fade show" style={{display: 'block', backgroundColor: 'rgba(0,0,0,0.5)'}} tabIndex="-1">
                    <div className="modal-dialog">
                      <div className="modal-content">
                        <div className="modal-header">
                          <h5 className="modal-title">
                            {actionType === 'valide' ? 'Validation du médecin' : 'Rejet du médecin'}
                          </h5>
                          <button 
                            type="button" 
                            className="btn-close" 
                            onClick={() => setConfirmModalVisible(false)}
                          ></button>
                        </div>
                        <div className="modal-body">
                          <p>
                            {actionType === 'valide' 
                              ? `Êtes-vous sûr de vouloir valider Dr. ${currentDoctor?.nom} ?` 
                              : `Êtes-vous sûr de vouloir rejeter Dr. ${currentDoctor?.nom} ?`
                            }
                          </p>
                        </div>
                        <div className="modal-footer">
                          <button 
                            type="button" 
                            className="btn btn-secondary" 
                            onClick={() => setConfirmModalVisible(false)}
                          >
                            Annuler
                          </button>
                          <button 
                            type="button" 
                            className={`btn ${actionType === 'valide' ? 'btn-success' : 'btn-danger'}`}
                            onClick={handleStatusChange}
                          >
                            {actionType === 'valide' ? 'Valide' : 'Rejete'}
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
    </>
  );
}

export default AdminDashboard;