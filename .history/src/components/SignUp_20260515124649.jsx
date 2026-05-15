import React from 'react'
import { NavLink } from 'react-router-dom'

function SignUp() {
  return (
    <main>
            <div id="auth-form">
                <h2>Inscription</h2>
                <form method="post" action="">
                    <div>
                        <label HtmlFor="lo">Login:</label>
                        <input type="text" name="lo" id="lo" />
                    </div>
                    <div>
                        <label HtmlFor="mp">Mot de passe:</label>
                        <input type="password" name="mp" id="mp" />
                    </div>
                    <div>
                        <label HtmlFor="mp2">Mot de passe à nouveau:</label>
                        <input type="password" name="mp2" id="mp2" />
                    </div>
                    <div>
                        <input type="submit" value="Créer le compte" className="submit-btn" />
                    </div>
                    <hr />
                    <p>
                        Vous avez déjà un compte ? <NavLink to="/connexion">Connectez vous</NavLink>
                    </p>
                </form>
            </div>
            <div id="auth-img">
                <img src={require("../img/auth_img.png")} />
            </div>
        </main>
  )
}

export default SignUp
