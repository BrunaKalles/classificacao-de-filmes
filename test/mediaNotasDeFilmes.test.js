import {assert} from 'chai';
import {gerarMediaDeNotas, verificarQuantidaDeNotas} from '../src/notas.js'



describe('Notas de Filmes', ()=>{
    describe('Média de notas', ()=>{
        it('CT01 - Todas as notas são 10', ()=>{

            //Arrange
            const listaFilmes = [
                {nomeFilme: 'Matrix', nota:10},
                {nomeFilme: 'Matrix', nota:10},
                {nomeFilme: 'Matrix', nota:10}
            ]
            const resultadoEsperado = 10

            //Act
            const resultadoObtido = gerarMediaDeNotas(listaFilmes)
            //Asert
            assert.equal(resultadoEsperado, resultadoObtido, `O resultado esperado ${resultadoEsperado} é diferente do obtido`)

            
        })
        it('CT02 - Lista vazia', ()=>{

            //Arrange
            const listaFilmes = []
            const resultadoEsperado = 'Não foi possível calcular a média.'

            //Act
            const resultadoObtido = gerarMediaDeNotas(listaFilmes)
            //Asert
            assert.equal(resultadoEsperado, resultadoObtido, `O resultado esperado ${resultadoEsperado} é diferente do obtido`)

            
        })
        it('CT03 - Deve calcular quando estiver faltando uma nota', ()=>{

            //Arrange
            const listaFilmes = [
                {nomeFilme: 'Matrix', nota:10},
                {nomeFilme: 'Matrix', nota:10},
                {nomeFilme: 'Matrix', nota: null}
            ]

            const resultadoEsperado = 10

            //Act
            const resultadoObtido = gerarMediaDeNotas(listaFilmes)
            //Asert
            assert.equal(resultadoEsperado, resultadoObtido, `O resultado esperado ${resultadoEsperado} é diferente do obtido`)

        })
    })
    
    describe('Pesquisa de notas', ()=>{
        it('CT01 - Todas as notas são 10', ()=>{

            //Arrange
            const listaFilmes = [
                {nomeFilme: 'Matrix', nota:10},
                {nomeFilme: 'Matrix', nota:10},
                {nomeFilme: 'Matrix', nota:10}
            ]
            const resultadoEsperado = 3

            //Act
            const resultadoObtido = verificarQuantidaDeNotas(10,listaFilmes)
            //Asert
            assert.equal(resultadoEsperado, resultadoObtido, `O resultado esperado ${resultadoEsperado} é diferente do obtido`)
            
        })
        it('CT02 - Pesquisar por nota 10 deve rertornar 2 notas encontradas', ()=>{

            //Arrange
            const listaFilmes = [
                {nomeFilme: 'Matrix', nota:10},
                {nomeFilme: 'Matrix', nota:10},
                {nomeFilme: 'Matrix', nota:8}
            ]
            const resultadoEsperado = 2

            //Act
            const resultadoObtido = verificarQuantidaDeNotas(10,listaFilmes)
            //Asert
            assert.equal(resultadoEsperado, resultadoObtido, `O resultado esperado ${resultadoEsperado} é diferente do obtido`)
            
        })
        it('CT03 - Pesquisar por nota 0 deve retornar 0 notas encontradas', ()=>{

            //Arrange
            const listaFilmes = [
                {nomeFilme: 'Matrix', nota:10},
                {nomeFilme: 'Matrix', nota:10},
                {nomeFilme: 'Matrix', nota:10}
            ]
            const resultadoEsperado = 0

            //Act
            const resultadoObtido = verificarQuantidaDeNotas(0,listaFilmes)
            //Asert
            assert.equal(resultadoEsperado, resultadoObtido, `O resultado esperado ${resultadoEsperado} é diferente do obtido`)
            
        })
    })
})