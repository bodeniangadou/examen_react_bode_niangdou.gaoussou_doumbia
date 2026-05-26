import React from 'react'
export default function Cart() {
  return (
    <main>
            <div id="panier">
                <table>
                    <thead>
                        <tr>
                            <th class="photo">Photo</th>
                            <th class="nom">Nom</th>
                            <th class="prix">Prix (F CFA)</th>
                            <th class="quantite">Quantité</th>
                            <th class="total">Total (F CFA)</th>
                            <th class="action">Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr id="1">
                            <td class="photo"><img src={require("../img/products/product-1.jpg")} /></td>
                            <td class="nom">Polo bleu</td>
                            <td class="prix">3000</td>
                            <td class="quantite">2</td>
                            <td class="total">6000</td>
                            <td class="action"><button class="plus-panier"><img src={require("../img/icons/add.png")} /></button><button class="minus-panier"><img src={require("../img/icons/minus.png")} /></button><button class="remove-panier"><img src={require("../img/icons/delete.png")} /></button></td>
                        </tr>
                        <tr id="2">
                            <td class="photo"><img src={require("../img/products/product-2.jpg")} /></td>
                            <td class="nom">App photo</td>
                            <td class="prix">3000</td>
                            <td class="quantite">2</td>
                            <td class="total">6000</td>
                            <td class="action"><button class="plus-panier"><img src={require("../img/icons/add.png")} /></button><button class="minus-panier"><img src={require("../img/icons/minus.png")} /></button><button class="remove-panier"><img src={require("../img/icons/delete.png")} /></button></td>
                        </tr>
                    </tbody>
                    <tfoot>
                        <tr>
                            <td colspan="2" class="grandtotal">GRAND TOTAL (F CFA)</td>
                            <td colspan="4" class="grandtotalv">20000</td>
                        </tr>
                    </tfoot>
                </table>
                <div id="btns-confirmer-annuler-panier">
                    <button id="confirmer-payer">Confirmer le panier et payer</button>
                    <button id="vider-panier">Vider le panier et reprendre</button>
                </div>
            </div>
        </main>
  )
}