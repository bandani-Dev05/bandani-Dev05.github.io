/*
    1. //-[Cica]-//
    Valósíts meg egy cica osztályt:
    - a következő adatokkal: neve, súlya, és hogy éhes-e (az éhes legyen boolean típusú)
    - Az osztálynak legyen egy eszik metódusa, ami egy float értéket vár (étel mennyisége), 
    és egy boolean-al tér vissza (sikeres volt -e az etetés). Ha a macska éhes, az etetés
    sikeres, és a súlya nőjön az étel mennyiségével. A macska ezután ne legyen éhes. Ha a
    macska nem éhes, az etetés nem sikeres.
    -Az osztálynak legyen egy futkos metódusa, ami nem vár paramétert. A macska
    súlya csökkenjen 0.1-el, és ha nem volt éhes, akkor éhezzen meg.
*/
class Cica {
    name;
    weight;
    hungry;
    #foodQuantity;
    #feedingStatus;

    constructor(catName, catWeight) {
        this.name = catName;
        this.weight = catWeight;
        this.hungry = true;
        this.#foodQuantity = 0;
        this.#feedingStatus = true;
    }

    eszik(food) {
        if (this.hungry) {
            this.#foodQuantity += food;
            this.weight += food;
            this.#feedingStatus = true;
        } else {
            this.#feedingStatus = false;
        }
        if (this.#foodQuantity >= 10) {
            this.hungry = false;
        }
        return this.#feedingStatus;
    }
    get currentFoodQuantity() {
        return this.#foodQuantity;
    }

    futkos() {
        let calorie = 3
        this.weight -= calorie;
        if (this.#foodQuantity - calorie <= 0) {
            this.#foodQuantity = 0;
        } else {
            this.#foodQuantity -= 3;
        }
        if (this.#foodQuantity < 10) {
            this.hungry = true;
        }
        return `${cica1.name} szaladgált, ezzel elfogyasztott ${calorie}-gramm ételnek megfelelő kalóriát testtömege jelenleg: ${cica1.weight}.`
    }
}

let cica1 = new Cica("Rozsdás", 2780);

if (cica1.eszik(5)) {
    console.log(`${cica1.name} etetése sikeres volt. Megkapott összesen: ${cica1.currentFoodQuantity}-gramm ételt testtömege jelenleg: ${cica1.weight}.`);
} else {
    console.log(`${cica1.name} etetése sikertelen, a cica nem éhes, már kapott összesen: ${cica1.currentFoodQuantity}-gramm ételt testtömege jelenleg: ${cica1.weight}.`);
}
console.log(cica1.currentFoodQuantity);
console.log(cica1.futkos());

/*
    2. //-[Autó]-//
    Valósítsatok meg egy Autó osztályt
    - Az Auto osztály konstruktorában állítsuk be az autó rendszámát, az üzemanyagtartály méretét literben,
      az autó átlagfogyasztását (Hány litert fogyaszt 100km-en), és azt, hogy az auto eddig hány km-et tett meg.

    - rendelkezzen a egy tankol metódussal, ami paraméterként megkapja, hogy hány litret szeretnénk tankolni.
        - A tankolás sikeres, ha a tartályba belefér még a tankolni kívánt mennyiség
        - A tankolás sikertelen, ha nem fér bele a kívánt mennyiség.
        - A metódus visszatér a tankolás sikerével vagy sikertelenségével, azaz egy logikai típussal.

    - rendelkezzen egy szervíz (szerviz) metódussal, ami lefut előszőr a konstruktorban.
        - Ez a 10 000 km-enkénti kötelező szervízet jelenti.
        - ha megtettünk vele 10 000 km tvolságot, kötelezően szervízelni kell, anékül ne indulhasson el az autó.
          szervíz után természetesen ez a számláló nullázódik.

    - rendekezzen egy száguld (szaguld) metódussal, ami paraméterben megkapja az utazás távolságát km-ben.
        - az üzemanyag fogyjon annyival, amennyi szükséges a megtenni kívánt távolság megtételéhez.
        - a megtett km-ek növekedjen a megtett út hosszával.
        - ha nincs elegendő üzemanyag, az autó ne induljon es térjen vissza "tankolj" üzenettel.
        - ha eljött a kötelező szervíz ideje, az autó ne induljon el és térjen vissza "szerviz" üzenettel.
        - ha sikeresen megtette a távot, térjen vissza "siker" üzenettel.
*/

class Auto {
    autoMarka;
    autoTipus;
    rendszam;
    kilometeroraAllas;
    serviceKilometer;
    serviceStatus;
    uzemanyagtartaly;
    fogyasztas;
    telitettseg;
    autoStart;

    constructor(marka, tipus, rsz, kilometerora, szervizKilometer, tartalymeret, atlagfogy, telitettseg) {
        this.autoMarka = marka;
        this.autoTipus = tipus;
        this.rendszam = rsz.toUpperCase();
        this.kilometeroraAllas = kilometerora;
        this.serviceKilometer = szervizKilometer;
        this.uzemanyagtartaly = tartalymeret;
        this.fogyasztas = atlagfogy;
        this.telitettseg = telitettseg;
        this.autoStart = true;

        this.serviceCheck();
    }
    serviceCheck() {
        if (this.serviceKilometer >= 10000) {
            return this.serviceStatus = true;

        } else {
            return this.serviceStatus = false;
        }
    }

    tankolas(liter) {
        if (this.uzemanyagtartaly >= (liter + this.telitettseg)) {
            this.telitettseg += liter;
            return true;
        } else {
            return false;
        }
    }

    szaguldas(kilometer) {
        if (this.serviceCheck()) {
            this.autoStart = false;
            return `SERVÍZ szükséges`;
        }
        if (kilometer > this.telitettseg * this.fogyasztas) {
            this.autoStart = false;
            return `Tankolj öreg, nincs elég nafta`;
        };
        if (this.autoStart === true) {
            this.kilometeroraAllas += kilometer;
            this.serviceKilometer += kilometer;
            this.telitettseg -= (this.fogyasztas * kilometer) / 100;
            return `A táv sikeresen megtéve`
        }
    }
}
let auto1 = new Auto("Alfa Romeo", "147", "plf814", 198651, 3500, 65, 9, 21);
console.log(auto1.tankolas(20))
console.log(auto1.szaguldas(100));
console.log(auto1.serviceKilometer);
console.log(auto1.telitettseg);
/*
    3. //-[Tömb class]-//
    Készíts egy osztályt, mely egy tömböt tárolására alkalmas, és
      - Képes kiszamolni az elemek összegét, átlagát, minimumát, maximumát (ezek egy-egy külön függvény legyenek)
      - Egy másik ugyanilyen példány tömbjének elemeiből képes átvenni azokat az elemeket, amelyek még nem szerepelnek saját
      magában
*/

class TombOsztaly {

    tomb;

    constructor(tomb) {
        this.tomb = tomb;
    }

    minimum() {
        return this.tomb.reduce((min, n) => min ? min : n);
    }

    maximum() {
        return this.tomb.reduce((max, n) => max ? n : max);
    }
    osszeg() {
        return this.tomb.reduce((sum, n) => sum + n);
    }
    atlag() {
        return this.osszeg() / this.tomb.length;
    }

    elematvetel(tomb) {
        let kulonbsegTomb = tomb.filter(elem => !this.tomb.includes(elem));

        for (let e of kulonbsegTomb) {
            this.tomb.push(e);
        }
        return this.tomb;
    }

    get elemek() {
        return this.tomb;
    }

};

let tomb1 = new TombOsztaly([1, 2, 4, 6, 2, 4, 7, 4, 2, 2, 3, 42, 55, 22, 1, 0]);
let tomb2 = new TombOsztaly([34, 42]);

console.log(tomb1);
console.log(tomb1.minimum());
console.log(tomb1.maximum());
console.log(tomb1.osszeg());
console.log(tomb1.atlag());
console.log(tomb1.elematvetel(tomb2.elemek));

/*
    4. //-[Kör]-//
    Készíts egy kör osztályt, mely konstruktora megkapja a kör
    - sugarát
    - x, y, koordinátáit. Itt jelenik meg a képernyőn.
    - háttérszínét

    Példáonyisításkor jöjjön létre egy div, melyből kört csinálunk, Adjuyk hozzá a body-hoz, és állítsuk be a pozicióját x, y
    koordinátákra.

    Az osztály rendelkezzen egy .moveToXY(x, y) metódussal, mely a kört az új pozicióba helyezi.
    Hogy látványos legyen a mozgás, adjatok hozzá egy css animációt, mely 1 másodperc alatt mozgatja át a kört az új
*/

class Kor {
    sugar;
    xKoordinata;
    yKoordinata;
    backGroundColor;
    kor;

    constructor(r, x, y, bgc) {
        this.sugar = r;
        this.xKoordinata = x;
        this.yKoordinata = y;
        this.backGroundColor = bgc;

        this.kor = document.createElement('div');
        this.kor.style.position = "absolute";
        this.kor.style.backgroundColor = this.backGroundColor;
        this.kor.style.top = `${this.yKoordinata - this.sugar / 2}px`;
        this.kor.style.left = `${this.xKoordinata - this.sugar / 2}px`;
        this.kor.style.height = `${this.sugar}px`;
        this.kor.style.width = `${this.sugar}px`;
        this.kor.style.borderRadius = "50%";

        document.body.append(this.kor);
    }

    moveToXY(x, y) {
        const ujX = this.xKoordinata + x;
        const ujY = this.yKoordinata + y;
        this.kor.animate([
            {
                top: `${this.yKoordinata - this.sugar / 2}px`,
                left: `${this.xKoordinata - this.sugar / 2}px`
            },
            {
                top: `${ujY - this.sugar / 2}px`,
                left: `${ujX - this.sugar / 2}px`
            },
        ], {
            duration: 1000,
            easing: "ease",
            fill: "forwards"
        });
        this.xKoordinata = ujX;
        this.yKoordinata = ujY;
    }
}

let kor1 = new Kor(100, 200, 200, "red");
let kor2 = new Kor(50, 300, 300, "blue");
kor1.moveToXY(100, 100);
kor1.moveToXY(100, 200);
kor1.moveToXY(-100, 200);


