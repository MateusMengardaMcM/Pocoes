function drinkPotion(type) {
    if (type === 'potion1') {
        alert("Você recuperou sua vida!");
    }
    else if (type === 'potion2') {
        alert("Você restaurou sua mana!");
    }
    else {
        alert("A poção estava envenenada e você morreu!");
    }
}