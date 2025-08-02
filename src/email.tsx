import React from 'react';


function EmailConfirme() {
  return (
    <div className="container text-center mt-5">
      <h2 className="text-success">Email vérifié avec succès ✅</h2>
      <p>Vous pouvez maintenant vous connecter à votre compte.</p>
      <a href="/login" className="btn btn-primary">Se connecter</a>
    </div>
  );
}

export default EmailConfirme;
