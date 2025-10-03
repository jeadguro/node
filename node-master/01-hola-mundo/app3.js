console.log('inicio de programa');

setTimeout( () => {
    console.log('Primer Timeout')
}, 3000 );

setTimeout( () => {// como tenemos asignada una variable, esta funcion se mete a un stack de procedimientos   
    console.log('Segundo Timeout')
}, 0 );

setTimeout( () => {
    console.log('Tercer Timeout')
}, 0 );

console.log('fin del programa');