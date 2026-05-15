import React from 'react'

function Contact() {
  return (
     <main>
            <div id="auth-form">
                <h2>Contact</h2>
                <form method="post" action="">
                    <div>
                        <label htmlFor="lo">Nom:</label>
                        <input type="text" name="lo" id="lo" />
                    </div>
                    <div>
                        <label htmlFor="mp">Email:</label>
                        <input type="email" name="mp" id="mp" />
                    </div>
                    <div>
                        <label htmlFor="obj">Objet:</label>
                        <input type="email" name="mp" id="mp" />
                    </div>
                    <div>
                                            <label htmlFor="ms">Message:</label>

                        <textarea name="ms" id="ms"></textarea>
                    </div>
                    
                    <div>
                        <input type="submit" value="Nous contacter" className="submit-btn" />
                    </div>
                    <hr />
                    
                </form>
            </div>
            <div id="auth-img">
                <img src={require("../img/cover2.webp")} />
            </div>
        </main>
  )
}

export default Contact
