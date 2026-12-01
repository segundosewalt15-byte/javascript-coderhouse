const anioActual = new Date().getFullYear();
let continuar = true;

while (continuar) {
  const nombre = prompt("¿Cómo te llamás?");
  if (nombre === null) break;

  const ciudad = prompt("¿En qué ciudad vivís?");
  if (ciudad === null) break;

  const anioNacimientoTexto = prompt("¿En qué año naciste?");
  if (anioNacimientoTexto === null) break;

  const anioNacimiento = Number(anioNacimientoTexto);

  if (nombre.trim() === "" || ciudad.trim() === "") {
    alert("Completá tu nombre y tu ciudad.");
  } else if (!Number.isInteger(anioNacimiento) || anioNacimiento <= 0) {
    alert("Ingresá un año de nacimiento válido, por ejemplo 2006.");
  } else if (anioNacimiento > anioActual) {
    alert("El año de nacimiento no puede ser posterior al año actual.");
  } else {
    const edadAproximada = anioActual - anioNacimiento;
    const mensaje = `¡Hola, ${nombre.trim()}! Vivís en ${ciudad.trim()} y tenés aproximadamente ${edadAproximada} años.`;

    console.log(mensaje);
    alert(mensaje);
  }

  continuar = confirm("¿Querés calcular otra edad?");
}

console.log("Simulador de edad finalizado.");