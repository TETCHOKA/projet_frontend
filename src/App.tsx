import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
//import './App.css'
import Acceuil from './acceuil'
import Inscription from './inscription'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import EmailConfirme from './email'
import Login from './login'
import Medecin from './inscription_medecin'
import AdminDashboard from './dashboard_admin'
import PatientDashboard from './patient'
import Medecindashboard from './medecin'
import Loginmedecin from './connexion_medecin'
import Contact from './contact'
import MediTrackFooter from './composants/footer'
import Apropos from './apropos'
import PraticienList from './consultation_videos'
import Accueil1 from './test'
import Navbar1 from './composants/navbaracceuil'



function App() {
  

  return (
    <>
        
        {/* <Medicament/> */}
        {/* <Acceuil/> */}
        {/* <Inscription/> */}
        <BrowserRouter>
      <Routes>
        <Route path="/inscription" element={<Inscription />} />
        <Route path="/medecin" element={<Medecin />} />
        <Route path="/email-verified" element={<EmailConfirme />} />
        <Route path="/login" element={<Login/>} />
        <Route path="/medecin/login" element={<Loginmedecin/>} />
        <Route path="/dashboard_patient" element={<PatientDashboard/>}/>
        <Route path="/dashboard_medecin" element={<Medecindashboard/>}/>
        <Route path="/admin" element={<AdminDashboard/>} />
        <Route path='*' element={<h1>Page not found</h1>} />
        <Route path='/contact' element={<Contact/>} />
        <Route path='/acceuil' element={<Acceuil/>} />
        <Route path='/essaie' element={<Accueil1/>} />
        <Route path='/footer' element={<MediTrackFooter/>} />
        <Route path='/consultationvideo' element={<PraticienList/>}/>
        <Route path='/' element={<Acceuil/>}/>
        <Route path='/apropos' element={<Apropos/>}/>
        <Route path='/nav' element={<Navbar1/>}/>
        </Routes>
     </BrowserRouter>

    </>
  )
}

export default App
