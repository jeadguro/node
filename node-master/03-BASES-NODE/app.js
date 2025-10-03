const fs = require('fs')
const {crearArchivo} = require('./helpers/multiplicar');
const { argv } = require('process');

console.clear();

console.log(process.argv);

const [,,arg3 = 'x=5'] = process.argv;
const[,x]  = arg3.split('=');
console.log(x);

// variable[ , , x] = argv




// const x = 3

crearArchivo( x )
    .then( (nombreArchivo) => console.log (`Archivo ${nombreArchivo} creado`)  )
    .catch(err => console.log(err) );

