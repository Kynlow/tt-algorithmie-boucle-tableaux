
function afficherUniquementPair(tabNum) {
    let total = []

  for (let i = 0; i < tabNum.length; i++) {
    if (tabNum[i] % 2 == 0) {
        total.push(tabNum[i])
    }
  }
  return total
}

console.log(afficherUniquementPair([1, 2, 3, 4, 5, 6]))