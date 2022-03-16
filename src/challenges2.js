const { TestScheduler } = require("jest");

// Desafio 11
function generatePhoneNumber(numero) {
  let numeroDeTelefone = '';
  let stringDoArray = ''
  if (numero.length != 11) {
    return "Array com tamanho incorreto."
  }
  for (let index = 0; index <= numero.length - 1; index += 1) {
    let quantasVezes = 0;
    for (let index2 = 0; index2 <= numero.length - 1; index2 += 1) {
      if (numero[index] == numero[index2]) {
        quantasVezes += 1
      }
    } 
    if (quantasVezes >= 3) {
      return "não é possível gerar um número de telefone com esses valores"
    } else if (numero[index] < 0 || numero[index] > 9) {
      return "não é possível gerar um número de telefone com esses valores"
    } else  if (numero[index] == numero[0] && stringDoArray.length < 1) {
      stringDoArray += '(' + numero[0]
    } else if (numero[index] == numero[1] && stringDoArray.length < 3) {
      stringDoArray += numero[1] + ') '
    } else if (numero[index] == numero[6] && stringDoArray.length < 10) {
      stringDoArray += numero[6] + '-'
    } else {
      stringDoArray += numero[index]
    }
  } return stringDoArray
}
// Desafio 12
function triangleCheck(lineA, lineB, lineC) {
  if (lineA < lineB + lineC && lineB < lineA + lineC && lineC < lineA + lineB && lineA > lineB - lineC && lineB > lineA - lineC && lineC > lineA - lineB && lineA > lineC - lineB && lineB > lineC - lineA && lineC > lineB - lineA) {
    return true
  } else { return false }

}

// Desafio 13
function hydrate(stringBebidas) {
  let qualquerNumero = /\d+/g
  let numeroDeBebidas = stringBebidas.match(qualquerNumero)
  let coposDeAgua = 0;
  console.log(numeroDeBebidas.length - 1)
  for (let index = 0; index < numeroDeBebidas.length; index += 1) {
    coposDeAgua += parseInt(numeroDeBebidas[index]);
  }
  if (coposDeAgua == 1) {
    return "1 copo de água"
    //return coposDeAgua + ' copos de água'
  } else
    //return coposDeAgua + ' copos de água'
    //return "1 copo de água"
    return coposDeAgua + ' copos de água'
}
console.log(hydrate('1 cerveja'))
//Referências: https://www.youtube.com/watch?v=pfkkdzeyx6U&ab_channel=AllThingsJavaScript%2CLLC

module.exports = {
  generatePhoneNumber,
  hydrate,
  triangleCheck,
}; 
