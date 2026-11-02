const nombre = prompt("¿Cómo te llamás?");
const ciudad = prompt("¿En qué ciudad vivís?");
const anioNacimientoTexto = prompt("¿En qué año naciste?");
const anioNacimiento = parseInt(anioNacimientoTexto, 10);
const anioActual = new Date().getFullYear();

if (nombre === null || ciudad === null || anioNacimientoTexto === null) {
  alert("Cancelaste la carga de datos. Podés volver a intentarlo.");
} else if (nombre.trim() === "" || ciudad.trim() === "" || Number.isNaN(anioNacimiento)) {
  alert("Completá tu nombre, ciudad y un año de nacimiento válido.");
} else {
  let edadAproximada = anioActual - anioNacimiento;

  if (edadAproximada < 0) {
    alert("El año de nacimiento no puede ser posterior al año actual.");
  } else {
    const mensaje = `¡Hola, ${nombre.trim()}! Vivís en ${ciudad.trim()} y tenés aproximadamente ${edadAproximada} años.`;
    console.log(mensaje);
    alert(mensaje);
  }
}
