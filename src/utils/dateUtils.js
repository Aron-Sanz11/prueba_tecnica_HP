// Declaramos la fecha de hoy y la retornamos
export const getTodayDate = () => {
    const today  = new Date();
    // setemaos el tiempo para 
    today.setHours(0,0,0,0);
    return today;
}
// Aquí recibimos la fecha para calcular
export const getExpirationStatus = (expirationDate) => {
    if(!expirationDate) return "Desconocido";

    const today = getTodayDate();
    const expDate = new Date(expirationDate);
    // Seteamos también el tiempo que nos llega del producto
    expDate.setHours(0,0,0,0);
    // Calculamos la diferencia 
    const diffTime = expDate.getTime() - today.getTime();
    // getTime nos da milisegundo y por ello calculamos los milisegundo del día y dividimos la diferencia entre 1 día y redondeamos
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if(diffDays < 0){
        return "expirado";
    }

    if(diffDays <= 7){
        return "pronto";
    }

    return "valido";
}

export const getDaysUntilExpiration = (expirationDate) => {
    const today = getTodayDate();
    const expDate = new Date(expirationDate);
    expDate.setHours(0,0,0,0);

    const diffTime = expDate.getTime() - today.getTime();
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
}