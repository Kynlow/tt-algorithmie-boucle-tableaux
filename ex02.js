function estDansPlage(num, min, max) {
  if (num >= min && num <= max) {
    return true
  } else {
    return false
  }
}

console.log(estDansPlage(0, 0, 2))