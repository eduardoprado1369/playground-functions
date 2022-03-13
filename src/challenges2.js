// Desafio 11
function generatePhoneNumber(numero) {
  let numeroDeTelefone = '(  )      -    ';
  // numeroDeTelefone[0] = '(';
  // numeroDeTelefone[3] = ')';
  // numeroDeTelefone[4] = ' ';
  // numeroDeTelefone[10] = '-';
  
  let quantasVezes = 0;
  for (let index = 0; index <= numero.length - 1; index += 1) {
    if (numero.length !== 11) {
      return "Array com tamanho incorreto."
    } else if (numero.length == 11 && numero[index] < 0 || numero.length == 11 || numero[index] > 9 /*|| numero.match(numero[index].length) >= 3*/) {
      return "não é possível gerar um número de telefone com esses valores"
    } else {
    
     // numeroDeTelefone[1].replace(' ', numero[0])
    // numeroDeTelefone[1] == numero[0]
    // numeroDeTelefone[2] == numero[1]
    // numeroDeTelefone[5] == numero[2]
    // numeroDeTelefone[6] == numero[3]
    // numeroDeTelefone[7] == numero[4]
    // numeroDeTelefone[8] == numero[5]
    // numeroDeTelefone[9] == numero[6]
    // numeroDeTelefone[11] == numero[7]
    // numeroDeTelefone[12] == numero[8]
    // numeroDeTelefone[13] == numero[9]
    // numeroDeTelefone[14] == numero[10]
   return numeroDeTelefone
    }
  }
}
//Referências: https://www.techiedelight.com/count-occurrences-character-string-javascript/
//https://www.w3schools.com/jsref/jsref_match.asp

// Desafio 12
function triangleCheck(lineA, lineB, lineC) {
if (lineA < lineB + lineC && lineB < lineA + lineC && lineC < lineA + lineB && lineA > lineB - lineC && lineB > lineA - lineC && lineC > lineA - lineB && lineA > lineC - lineB && lineB > lineC - lineA && lineC > lineB - lineA) {
  return true} else {return false}

} 

// Desafio 13
function hydrate() {
  // seu código aqui
}

module.exports = {
  generatePhoneNumber,
  hydrate,
  triangleCheck,
};
