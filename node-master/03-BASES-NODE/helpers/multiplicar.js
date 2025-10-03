const fs = require('fs')
 

const crearArchivo = async(x = 5)  =>{

    try {
        
        const nombreArchivo = `tabla-${x}.txt`;
    
        console.log('=================')
        console.log(`   TABLA DEL `, x)
        console.log('=================')
    
        let salida = '';
        
        for (let i =1; i <= 10; i++){
        
            salida += `${i} * ${x} =  ${i * x}\n`;
            
        }
        
        console.log(salida);
        
        fs.writeFileSync(nombreArchivo, salida);
    
        return `${nombreArchivo}`;

    } catch (err) {
        throw err;
    }


};


module.exports={
    crearArchivo
}
