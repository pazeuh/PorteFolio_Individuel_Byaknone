function VoirProjets() {
  const section = document.querySelector('#mes-projet');
  section.scrollIntoView({ behavior: 'smooth' })
}
function validerFormulaire() {
    const sujets = document.Monformulaire.sujet.value;
            if (sujets === "") {
                alert("Veuillez entrer votre sujet.");
                return false; 
            }
            return true; 
}
function Visiter(){
    alert("veuillez me contacter sur le numero whasap +235 24345634"); 
}
function Survol(){
    alert(" c'est le nom complet du proprietaire de portefolio")
}

document.getElementById('afficher').addEventListener('click', function(){
 var detailsite=document.getElementById('details');
    if(detailsite.style.display==='block'){
  detailsite.style.display='none';
}
else
  {
    detailsite.style.display='block';
  }
});
document.getElementById("entreprise").addEventListener('mouseover',function(){
    document.getElementById("Cabinet").style.display= 'block';
})
document.getElementById("entreprise").addEventListener('mouseout',function(){
    document.getElementById("Cabinet").style.display='none';
})