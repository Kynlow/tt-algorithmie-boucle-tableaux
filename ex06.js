const exemplePersonne = [
	{
		prenom: "fghjk",
		nom: "Tutu",
		age: 5545,
	},
	{
		prenom: "Toto",
		nom: "Tutu",
		age: 26,
	},
	{
		prenom: "Tata",
		nom: "Tutu",
		age: 400,
	},
];

function chercherPersonneParPrenom(tabPersonne, prenom) {
	for (let i = 0; i < tabPersonne.length; i++) {
		if (tabPersonne[i].prenom == prenom) {
			return tabPersonne[i].age;
		}
	}
}

console.log(chercherPersonneParPrenom(exemplePersonne, "Tata"));
