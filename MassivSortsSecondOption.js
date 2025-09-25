let Massive = [2,7,1,5,8]
let minIndex
for (let i = 0; i < Massive.length; i++) {
    minIndex = i;
    for (let j = i + 1; j < Massive.length; j++) {
        if (Massive[j] < Massive[minIndex]) {
            minIndex = j
        }
    }
    if (minIndex !== i) {
        [Massive[i],Massive[minIndex]] = [Massive[minIndex],Massive[i]]
    }
}
console.log(Massive)