const { TestScheduler } = require("jest")

// Desafio 1
function compareTrue(valor1, valor2) {
  if (valor1 === true && valor2 === true) {
    return true
  } else { return false }


}

// Desafio 2
function calcArea(base, height) {
  let area = base * height / 2
  return area;
}
calcArea(10, 50)
calcArea(5, 2)
calcArea(51, 1)

// Desafio 3
function splitSentence(frase) {
  let palavra = '';
  let array = [];
  for (let index = 0; index < frase.length; index += 1) {
    if (frase[index] === ' ') {
      
        console.log('teste')
       array.push(palavra)
      palavra = ''
      //palavra += frase[index];
    //   // Nesta parte, se o caracter for diferente de ' ', ele será adicionado à string "palavra", que inicialmente é uma string vazia.
    }  
     else if (index == frase.length - 1) { 
    //    console.log('teste')
    //   array.push(palavra)
    palavra += frase[index];
    array.push(palavra)
    } else {   
      palavra += frase[index];
      //array.push (palavra);
      //palavra = '';
      
      // Se o caracter for igual a ' ', a variável "palavra" será enviada ao array, e depois a variável voltará a não ter nenhum elemento dentro dela. 
    }
  }
  return array;
}
console.log(splitSentence('Go Trybe'))


  // Desafio 4
  function concatName(array) {
  let string = '';
  string = array[array.length - 1] + ', ' + array[0]
  return string
  }

  // Desafio 5
  function footballPoints() {
    // seu código aqui
  }

  // Desafio 6
  function highestCount() {
    // seu código aqui
  }

  // Desafio 7
  function catAndMouse() {
    // seu código aqui
  }

  // Desafio 8
  function fizzBuzz() {
    // seu código aqui
  }

  // Desafio 9
  function encode() {
    // seu código aqui
  }
  function decode() {
    // seu código aqui
  }

  // Desafio 10
  function techList() {
    // seu código aqui
  }

  module.exports = {
    calcArea,
    catAndMouse,
    compareTrue,
    concatName,
    decode,
    encode,
    fizzBuzz,
    footballPoints,
    highestCount,
    splitSentence,
    techList,
  } 
