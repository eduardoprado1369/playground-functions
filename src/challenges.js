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
  function footballPoints(wins, ties) {
  let pontos = wins * 3 + ties
  return pontos
  }


  // Desafio 6
  function highestCount(array) {
    let maiorNumero = Math.max(...array)
    console.log(maiorNumero)
    let numeroDeVezes = 0; 
    for (let index = 0; index <= array.length - 1; index += 1 ) {
    if (array[index] === maiorNumero) {
    numeroDeVezes += 1
    }
    
    } return numeroDeVezes
    } 
    // referências: https://www.youtube.com/watch?v=IY7TRbXLU6c&ab_channel=AllThingsJavaScript%2CLLC 
    // https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Reference/Global_Objects/Math/max
  // Desafio 7
  function catAndMouse(mouse, cat1, cat2) {
  if  ((Math.abs(cat1 - mouse) < Math.abs (cat2 - mouse))) {
    return "cat1"
  } else if (Math.abs(cat2 - mouse) < Math.abs(cat1 - mouse)) {
    return "cat2"
  } else {
    return "os gatos trombam e o rato foge"
  }
  }
  //Referências: https://stackoverflow.com/questions/4652104/convert-a-negative-number-to-a-positive-one-in-javascript
  // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/abs

  // Desafio 8
  function fizzBuzz(arr) {
  let novoArr = []
  for (let index = 0; index <= arr.length - 1; index += 1) {
  if (arr[index] % 3 === 0 && arr[index] % 5 !== 0) {
    novoArr.push("fizz")
  } else if (arr[index] % 5 === 0 && arr[index] % 3 !== 0) {
    novoArr.push("buzz")
  } else if (arr[index] % 3 === 0 && arr[index] % 5 === 0) {
    novoArr.push("fizzBuzz")
  } else {
    novoArr.push("bug!")
  } 
  } return novoArr
  }

  // Desafio 9
  // a -> 1
  // e -> 2
  // i -> 3
  // o -> 4
  // u -> 5

  function encode(string) {
  let novaString = '';
  for (let index = 0; index <= string.length - 1; index += 1) {
  if (string[index] != 'a' && string[index] != 'e' && string[index] != 'i' && string[index] != 'o' && string[index] != 'u') {
    novaString += string[index]
  } else if
  (string[index] == "a") {
   novaString += "1"
  } else if (string[index] == "e") {
    novaString += "2"
  } else if (string[index] == "i") {
    novaString += "3"
  } else if (string[index] == "o") {
    novaString += "4"
  } else if (string[index] == "u") {
    novaString += "5"
  } 
  } return novaString
  }
  function decode(string) {
    let novaString = '';
    for (let index = 0; index <= string.length - 1; index += 1) {
    if (string[index] != '1' && string[index] != '2' && string[index] != '3' && string[index] != '4' && string[index] != '5') {
      novaString += string[index]
    } else if
    (string[index] == "1") {
     novaString += "a"
    } else if (string[index] == "2") {
      novaString += "e"
    } else if (string[index] == "3") {
      novaString += "i"
    } else if (string[index] == "4") {
      novaString += "o"
    } else if (string[index] == "5") {
      novaString += "u"
    } 
    } return novaString
  
  }

  // Desafio 10
  function techList(tecnologias, name) {
   let tecnologiasOrdenadas = tecnologias.sort()
   let tecnologiasDesejadas = []
   if (tecnologias.length < 1) {
     return 'Vazio!'
   } else {
   for (let index = 0; index <= tecnologias.length - 1; index +=1){
     tecnologiasDesejadas.push({
       tech: tecnologiasOrdenadas[index],
       name: name,
     }) }
   } return tecnologiasDesejadas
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
