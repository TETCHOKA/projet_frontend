import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import { useNavigate } from 'react-router-dom';



const logo = {
  url :'src/images/Group 5.png',
  alt :'logo',
}

function Navbar1(){
  
  const navigate = useNavigate();
    return(
        <>
          <nav className="navbar navbar-expand-sm navbar-dark" style={{backgroundColor:'#009EE2', position:'fixed', top:0, width:'100%', zIndex:1}}>
  <div className="container-fluid">
    <a className="navbar-brand" href="/"><img src={logo.url} alt={logo.alt} className="img-fluid"/></a>
    <div className="collapse navbar-collapse" id="mynavbar"> 
    </div>
                            <a href="/medecin" style={{fontSize:20, color:'white',  marginRight:20, cursor:'pointer', textDecoration:'none'}}>Vous etes professionnel de la santé ?</a>
      <form className="d-flex">
        <button className="btn btn-primary" type="button" style={{width:150, height:50, fontSize:20, color:'white', backgroundColor:'#009EE2', borderWidth:1, borderColor:'white', borderRadius:40, marginRight:20, cursor:'pointer'}} onClick={() => navigate('/inscription')}>Inscription</button>
        <button className="btn btn-primary" type="button" style={{width:150, height:50, fontSize:20, color:'#009EE2', backgroundColor:'white' , borderStyle:'none' , borderRadius:40, cursor:'pointer'}} onClick={() => navigate('/login')}>Connexion</button>
      </form>
  </div>
</nav>

        </>

    );
}


export default Navbar1;