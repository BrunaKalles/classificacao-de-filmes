
export function gerarMediaDeNotas(listaFilmes){

    if(listaFilmes == null){
        return 'Não foi possível calcular a média pois a lista está nula'
    }

    if(listaFilmes.length === 0){
        return 'Não foi possível calcular a média.'
    }
    

  //  listaFilmes.forEach((element) => {
  //      if(element == null){
  //          listaFilmes.pop(element)
  //      }
 //   })

    let notasAcumuladas = 0;
    let notasValidas = 0;
    
    for(let i = 0; i < listaFilmes.length; i++){
        if(listaFilmes[i].nota !== null){
            notasAcumuladas = notasAcumuladas + listaFilmes[i].nota
            notasValidas++
        }
    }

        //listaFilmes.forEach((element) =>{
         // if(element.nota !==null){
        //notasAcumuladas = notasAcumuladas + element.nota
        //notaValidas++
        //}
        //}


    
    return notasAcumuladas / notasValidas
}

export const verificarQuantidaDeNotas = (notaPesquisada, listaDeNotas) => {
   
    let quantidadeNotasEncontradas = 0

    listaDeNotas.forEach((elemento)=>{
        if(elemento.nota === notaPesquisada){
            quantidadeNotasEncontradas++
        }
    })

    return quantidadeNotasEncontradas
}

