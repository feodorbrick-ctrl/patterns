let Massive = [2,7,1,5,8]
let Number = Massive.length;
let swapped

do{
    swapped = false;
    for (let i = 0; i < Number - 1; i++) {
        if (Massive[i] > Massive[i + 1]) {
            [Massive[i],Massive[i + 1]] = [Massive[i + 1],Massive[i]]
            swapped = true
        }
    }
    Number--;
} while (swapped)

console.log(Massive)