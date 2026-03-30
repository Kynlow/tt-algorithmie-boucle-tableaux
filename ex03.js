function dernierElement(tab) {
return tab[tab.length - 1]

	for (let i = 0; i < tab.length; i++) {
		if (i == tab.length - 1) {
			return tab[i];
		}
	}
}

console.log(dernierElement([1, 2, 3, 4, 5, 6, 6, 7, 8]));
