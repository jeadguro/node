const deadpool = {
    nombre: 'Wade',
    apellido: 'Winston',
    poder: 'Regeneracion',
    getNombre: function(){
    return  `${this.nombre} ${this.apellido} ${this.poder}` 
    }
}

console.log(deadpool.getNombre() );

// const nombre   = deadpool.nombre;
// const apellido = deadpool.apellido;
// const poder    = deadpool.poder;
function imprimeHeroe({nombre, apellido, poder, edad  = 20}){
    console.log(nombre, apellido, poder, edad);
}

// imprimeHeroe(deadpool);
const heroes = ['deadpool', 'superman', 'batman'];

// h1 = heroes[0];
// h2 = heroes[1];
// h3 = heroes[2];
const [, , h3] = heroes

console.log (h3);
// const {nombre, apellido, poder, edad  = 0}= deadpool;
// console.log(nombre, apellido, poder, edad);