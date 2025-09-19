/*Escribir un programa utilizando Java que encuentre los dos elementos del arreglo que sumados dan 10. Se deben imprimir ambos números como resultado separados por un espacio (en el orden en que aparecen en el arreglo).
Por ejemplo, para el arreglo (1,3,4,2,7,0) el resultado sería: 3 7*/

function firstPairsSumTen(arr){
    const seen = new Map();
    for(let i = 0; i < arr.length; i++){
        const x = arr[i];
        const need = 10 - x;

        if(seen.has(need)){
            const a = need;
            const b = x;
            console.log(a + " " + b);
            return [a, b];
        }

        if(!seen.has(x)) seen.set(x, i);
    }

    console.log("No hay pareja que sumen 10");
    return null;
}

firstPairsSumTen([1, 3, 4, 2, 7, 0]);