let heroes = ['ironman','thor','hulk','shaktiman','spiderman','antaman'];
for(let i=0; i < heroes.length; i++){
console.log(heroes[i]);
}

let marvel_heroes = ["thor","spiderman","iroman"];
let deHeroes = ["batman","superman"];
let heroes1 = marvel_heroes.concat(deHeroes);
console.log(heroes1);

let marvel_heroe = ["thor","spiderman","iroman"];
let val = marvel_heroe.unshift();
console.log(marvel_heroe);



// practice 1

let marks = [89,32,45,54,90];
let sum =0;
for(let val of marks ){
    sum += val;
}
let avg = sum / marks.length;
console.log(`avg marks of the class = ${avg}`);

// practice 2

let items = [250,645,300,900,50];
 let i=0;
for(let val  of items) {
   
    let offer =  val/10;
    items[i]=items[i] - offer;
    console.log(`value after offer = ${items[i]}`);
    i++;
}
console.log(items);

// practice 3

let companies = ["Bloomberg","Uber","Microsoft","Google","IBM","Netflix"];
// companies.shift();
companies.splice(2, 1, "ola");
companies.push("Amazon");
console.log(companies);


