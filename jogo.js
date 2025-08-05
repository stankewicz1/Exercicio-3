function aguarde(){
let numeroSecreto = Math.floor( Math.random() * 10) + 1;
console.log(numeroSecreto);

let palpite;

for(; ;) {
    palpite = Number(prompt("Diga seu palpite de 1 a 10"));

if(palpite == numeroSecreto) {
    alert("Voce acertou ");
    break;
}
else{
    alert("errou apenas");
}
}
} 
let numeroSecreto = Math.floor( Math.random() * 10) + 1;
console.log(numeroSecreto);

function checkGuess() {
     
    let palpite = document.getElementById("visao").value ;
    
    let mensagem = document.getElementById("msg");
    

    if(palpite == numeroSecreto) {
    alert("Voce acertou ");
    
}
    else if(palpite > numeroSecreto) {
    alert("Um pouco menos")
 }
  else if (palpite< numeroSecreto){
    alert("Um pouco mais")
 }
 else{
    alert("Digite um numero valido")
 }
}
