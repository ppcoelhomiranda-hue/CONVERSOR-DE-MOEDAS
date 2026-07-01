function converter(){
let opcao, valor, total

opcao=parseInt(document.getElementById("txtopcao").value);
valor=parseFloat(document.getElementById("txtvalor").value);

switch (opcao){
case 1:
    resultado.innerHTML="Total US💲"+total.toFixed(2);
    total=valor/5.19;
    resultado.innerHTML=total; 
break; 
case 2:
    resultado.innerHTML="Total €"+total.toFixed(2);
 total=valor/5.90;
    resultado.innerHTML=total;
    break;
default:
    alert("opçao invalida")

}

}
