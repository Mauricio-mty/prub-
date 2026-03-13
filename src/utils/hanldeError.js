export function handleError(error,context){
   console.error(`Error en ${context}:`,error);

   throw new Error (`Error en${context}:${error.message}`);
}
