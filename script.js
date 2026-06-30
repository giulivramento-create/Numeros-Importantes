function numero (){
    let n;
    n=parseInt(document.getElementById("valores").value);
    switch(n){
        case 1:
            resultado.innerHTML=("190");
            break;
        case 2:
            resultado.innerHTML=("193");
            break;
        case 3:
            resultado.innerHTML=("192");
            break;
        case 4:
            resultado.innerHTML=("199");
            break;
        case 5:
            resultado.innerHTML=("197");
            break;
        case 6:
            resultado.innerHTML=("(21) 2332-2924");
            break;
        case 7:
            resultado.innerHTML=("(21) 2253-1177");
            break;
        case 8:
            resultado.innerHTML=("180");
            break;
        case 9:
            resultado.innerHTML=("100");
            break;
        case 10:
            resultado.innerHTML=("151");
            break;
        case 11:
            resultado.innerHTML=("(21) 2332-8611");
            break;
        case 12:
            resultado.innerHTML=("(21) 3460-4040");
            break;
        case 13:
            resultado.innerHTML=("(21) 2334-7910");
            break;
            default:
            resultado.innerHTML=("Opção Inválida.")
    }
}