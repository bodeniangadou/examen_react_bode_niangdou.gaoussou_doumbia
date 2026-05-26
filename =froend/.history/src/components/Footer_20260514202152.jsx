import React from 'react'
import facebook from "../img/icons/facebook.png" 
import vimeo from "../img/icons/vimeo.png" 
import twitter from "../img/icons/twitter.png"
import frick from "../img/icons/flickr.png" 
import rss from "../img/icons/rss.png"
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
                <p><img src={facebook} alt="Facebook" />
                                    <img src={twitter} alt="Twitter" />

                    <img src={vimeo} alt="  Vimero" />
                    <img src={frick }alt="Flickr" />
                    <img src={rss} alt="RSS" />
                </p>
            </div>
            <div id="copyright">
                <h3>Copyright &copy; Hamidou KASSOGUE @ 2023</h3>
            </div>            
    </div>
  )
}
