import React from 'react'
import facebook from "../img/icons/facebook.png" 
import vimeo from img/icons/vimeo.png" 
export default function Footer() {
  return (
    <div>
            <div id="contacts">
                <h2>Nous contactez ?</h2>
                <b>Tél (whatsapp):</b>  +223 60 60 60 60 <br />
                <b>Adresse:</b> Badalabougou, Rue 15, Porte 10. <br />
                <b>Email:</b> <a href="mailto:contact@eshop.ml">contact@eshop.ml</a>
            </div>
            <div id="reseaux-sociaux">
                <h2>Nous suivre ?</h2>
                <p><img src=alt="Facebook" />
                    <img src="img/icons/twitter.png" alt="Twitter" />
                    <img src="alt="Vimeo" />
                    <img src="img/icons/flickr.png" alt="Flickr" />
                    <img src="img/icons/rss.png" alt="RSS" />
                </p>
            </div>
            <div id="copyright">
                <h3>Copyright &copy; Hamidou KASSOGUE @ 2023</h3>
            </div>            
    </div>
  )
}
