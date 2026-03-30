let total = []

function afficherToutLesElementsSaufPremier(tab) {
	for (let i = 1; i < tab.length; i++) {
		if (i != 0) {
			total.push(tab[i])
		}
	}
    return total
}

console.log(afficherToutLesElementsSaufPremier([1, 2, 3, 4, 5, 6, 6, 7, 8]));
