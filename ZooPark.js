class ZooPark {
    constructor(animals) {
        this.animals = animals;
    }

    whatAnimalNumber(animalcall) {
        return this.animals.Call(animalcall)
    }
}

class LookingCell {
    Call() {
        throw new Error('Cell is not looking')
    }
}

class firstCell extends LookingCell {
    Call(animalcall) {
        return `Call 1 is ${animalcall} cat`;
    }
}

class secondCell extends LookingCell {
    Call(animalcall) {
        return `Call 2 is ${animalcall} dog`;
    }
}

class firthCell extends LookingCell {
    Call(animalcall) {
        return `Call 3 is ${animalcall} elephant`;
    }
}

class fourthCell extends LookingCell {
    Call(animalcall) {
        return `Call 4 is ${animalcall} aligater`;
    }
}

class fivethCell extends LookingCell {
    Call(animalcall) {
        return `Call 5 is ${animalcall} giraf`;
    }
}

class sixthCell extends LookingCell {
    Call(animalcall) {
        return `Call 6 is ${animalcall} wolf`;
    }
}

class seventhCell extends LookingCell {
    Call(animalcall) {
        return `Call 7 is ${animalcall} snake`;
    }
}

class eightthCell extends LookingCell {
    Call(animalcall) {
        return `Call 8 is ${animalcall} pig`;
    }
}

class ninethCell extends LookingCell {
    Call(animalcall) {
        return `Call 9 is ${animalcall} sheep`;
    }
}

class tenthCell extends LookingCell {
    Call(animalcall) {
        return `Call 10 is ${animalcall} bear`;
    }
}

const dorForZoo = new ZooPark(new tenthCell())
console.log(dorForZoo.whatAnimalNumber(100000));