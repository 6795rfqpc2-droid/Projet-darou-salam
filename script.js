/* ========================= */
/* script.js */
/* ========================= */

let transactions = []

let commissions = []

let agents = {}

let totalWave = 0

let totalOrange = 0

/* ========================= */
/* AJOUT TRANSACTION */
/* ========================= */

function ajouterTransaction(){

  let prenom =
  document.getElementById("prenom").value

  let montant =
  Number(
    document.getElementById("montant").value
  )

  let type =
  document.getElementById("type").value

  let service =
  document.getElementById("service").value

  let maintenant = new Date()

  let date =
  maintenant.toLocaleDateString("fr-FR")

  let heure =
  maintenant.toLocaleTimeString(
    "fr-FR",
    {
      hour: "2-digit",
      minute: "2-digit"
    }
  )

  let transaction = {

    date,

    heure,

    prenom,

    montant,

    type,

    service

  }

  transactions.push(transaction)

  if(!agents[prenom]){

    agents[prenom] = 0

  }

  agents[prenom] += montant

  sauvegarderTransactions()

  afficherTransactions()

}

/* ========================= */
/* AFFICHER TRANSACTIONS */
/* ========================= */

function afficherTransactions(){

  let tableau =
  document.getElementById("tableau")

  tableau.innerHTML = ""

  transactions.forEach(function(item, index){

    tableau.innerHTML += `

      <tr>

        <td>${item.date}</td>

        <td>${item.heure}</td>

        <td>${item.prenom}</td>

        <td>${item.montant} FCFA</td>

        <td>${item.type}</td>

        <td>${item.service}</td>

        <td>

          <button
          onclick="supprimerTransaction(${index})">

            Supprimer

          </button>

        </td>

      </tr>

    `
  })

}

/* ========================= */
/* SUPPRIMER TRANSACTION */
/* ========================= */

function supprimerTransaction(index){

  transactions.splice(index, 1)

  agents = {}

  transactions.forEach(function(item){

    if(!agents[item.prenom]){

      agents[item.prenom] = 0

    }

    agents[item.prenom] += item.montant

  })

  sauvegarderTransactions()

  afficherTransactions()

}

/* ========================= */
/* AJOUT COMMISSION */
/* ========================= */

function ajouterCommission(){

  let date =
  document.getElementById(
    "dateCommission"
  ).value

  let service =
  document.getElementById(
    "serviceCommission"
  ).value

  let montant =
  Number(
    document.getElementById(
      "commissionJour"
    ).value
  )

  let commission = {

    date,

    service,

    montant

  }

  commissions.push(commission)

  calculerCommissions()

  sauvegarderCommissions()

  afficherCommissions()

}

/* ========================= */
/* AFFICHER COMMISSIONS */
/* ========================= */

function afficherCommissions(){

  let tableau =
  document.getElementById(
    "tableauCommissions"
  )

  tableau.innerHTML = ""

  commissions.forEach(function(item, index){

    tableau.innerHTML += `

      <tr>

        <td>${item.date}</td>

        <td>${item.service}</td>

        <td>${item.montant} FCFA</td>

        <td>

          <button
          onclick="supprimerCommission(${index})">

            Supprimer

          </button>

        </td>

      </tr>

    `
  })

}

/* ========================= */
/* SUPPRIMER COMMISSION */
/* ========================= */

function supprimerCommission(index){

  commissions.splice(index, 1)

  sauvegarderCommissions()

  afficherCommissions()

  calculerCommissions()

}

/* ========================= */
/* CALCUL COMMISSIONS */
/* ========================= */

function calculerCommissions(){

  let totalTransactions = 0

  for(let nom in agents){

    totalTransactions += agents[nom]

  }

  let totalCommissions = 0

  commissions.forEach(function(item){

    totalCommissions += item.montant

  })

  let partAgents =
  totalCommissions * 0.10

  let resultat = ""

  for(let nom in agents){

    let part =

    (
      agents[nom]
      /
      totalTransactions
    )

    * partAgents

    resultat += `

      <div class="agent">

        <h3>${nom}</h3>

        <p>
          Transactions :
          ${agents[nom]} FCFA
        </p>

        <p>
          Commission :
          ${part.toFixed(0)} FCFA
        </p>

      </div>

    `
  }

  document.getElementById(
    "commissionsAgents"
  ).innerHTML = resultat

  totalWave = 0

  totalOrange = 0

  commissions.forEach(function(item){

    let reste =
    item.montant -
    (item.montant * 0.10)

    if(item.service === "Wave"){

      totalWave += reste

    }

    if(
      item.service ===
      "Orange Money"
    ){

      totalOrange += reste

    }

  })

  afficherBilan()

}

/* ========================= */
/* BILAN */
/* ========================= */

function afficherBilan(){

  document.getElementById(
    "bilan"
  ).innerHTML = `

    <div class="agent">

      <h3>Wave</h3>

      <p>
        Argent restant :
        ${totalWave.toFixed(0)} FCFA
      </p>

    </div>

    <div class="agent">

      <h3>Orange Money</h3>

      <p>
        Argent restant :
        ${totalOrange.toFixed(0)} FCFA
      </p>

    </div>

  `
}

/* ========================= */
/* SAUVEGARDE */
/* ========================= */

function sauvegarderTransactions(){

  localStorage.setItem(

    "transactions",

    JSON.stringify(transactions)

  )

}

function sauvegarderCommissions(){

  localStorage.setItem(

    "commissions",

    JSON.stringify(commissions)

  )

}

/* ========================= */
/* CHARGER */
/* ========================= */

function charger(){

  let dataTransactions =
  localStorage.getItem("transactions")

  if(dataTransactions){

    transactions =
    JSON.parse(dataTransactions)

    transactions.forEach(function(item){

      if(!agents[item.prenom]){

        agents[item.prenom] = 0

      }

      agents[item.prenom] += item.montant

    })

    afficherTransactions()

  }

  let dataCommissions =
  localStorage.getItem("commissions")

  if(dataCommissions){

    commissions =
    JSON.parse(dataCommissions)

    afficherCommissions()

    calculerCommissions()

  }

}

/* ========================= */
/* NOUVEAU MOIS */
/* ========================= */

function nouveauMois(){

  let maintenant = new Date()

  let mois =
  maintenant.getMonth() + 1

  let annee =
  maintenant.getFullYear()

  localStorage.setItem(

    `archive_transactions_${mois}_${annee}`,

    JSON.stringify(transactions)

  )

  localStorage.setItem(

    `archive_commissions_${mois}_${annee}`,

    JSON.stringify(commissions)

  )

  transactions = []

  commissions = []

  agents = {}

  totalWave = 0

  totalOrange = 0

  sauvegarderTransactions()

  sauvegarderCommissions()

  afficherTransactions()

  afficherCommissions()

  afficherBilan()

  afficherArchives()

}

/* ========================= */
/* ARCHIVES */
/* ========================= */

function afficherArchives(){

  let archives =
  document.getElementById("archives")

  archives.innerHTML = ""

  for(let i = 0; i < localStorage.length; i++){

    let cle =
    localStorage.key(i)

    if(
      cle.startsWith(
        "archive_transactions_"
      )
    ){

      let data =
      JSON.parse(
        localStorage.getItem(cle)
      )

      archives.innerHTML += `

        <div class="agent">

          <h3>${cle}</h3>

      `

      data.forEach(function(item){

        archives.innerHTML += `

          <p>

            📅 ${item.date}
            ⏰ ${item.heure}
            —
            ${item.prenom}
            —
            ${item.montant} FCFA
            —
            ${item.service}

          </p>

        `
      })

      archives.innerHTML += `

        </div>

      `
    }

    if(
      cle.startsWith(
        "archive_commissions_"
      )
    ){

      let data =
      JSON.parse(
        localStorage.getItem(cle)
      )

      archives.innerHTML += `

        <div class="agent">

          <h3>${cle}</h3>

      `

      data.forEach(function(item){

        archives.innerHTML += `

          <p>

            📅 ${item.date}
            —
            ${item.service}
            —
            ${item.montant} FCFA

          </p>

        `
      })

      archives.innerHTML += `

        </div>

      `
    }

  }

}

/* ========================= */
/* DEMARRAGE */
/* ========================= */

charger()

afficherArchives()