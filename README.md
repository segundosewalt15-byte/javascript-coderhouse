# Pre-entrega 2 · Calculadora de edad

Proyecto del Módulo 2 de JavaScript de Coderhouse. El simulador pide tu nombre, ciudad y año de nacimiento, calcula tu edad aproximada y te permite hacer varias consultas.

## ¿Cómo funciona?

El programa usa `prompt()` para pedir los datos y `Number()` para convertir el año de nacimiento a número. Con `if`, `else if` y `else` revisa que el nombre y la ciudad estén completos y que el año sea un entero positivo hasta el año actual.

Si los datos son válidos, resta el año de nacimiento al año actual y muestra un mensaje personalizado con `alert()` y `console.log()`. La edad es aproximada porque el cálculo solo tiene en cuenta el año.

Al terminar cada consulta, `confirm()` pregunta si querés calcular otra edad. Si elegís **Aceptar**, el bucle `while` vuelve a empezar. Si elegís **Cancelar**, el simulador termina. También podés salir al cancelar cualquiera de las preguntas.

## Archivos

- `index.html` carga el script con el atributo `defer`.
- `js/main.js` contiene las preguntas, las validaciones, el cálculo y el bucle.

## Cómo probarlo

1. Descargá o cloná el repositorio y abrí `index.html` en tu navegador.
2. Ingresá tu nombre, tu ciudad y un año de nacimiento válido. El resultado aparece en una alerta y en la consola.
3. Elegí **Aceptar** para repetir. Probá con un año futuro para ver el aviso de validación.
4. Elegí **Cancelar** para salir.

## Contenidos aplicados

- Variables con `const` y `let`.
- Conversión con `Number()` y validación con `Number.isInteger()`.
- Condicionales dentro de un bucle `while` y salida con `break`.
- Entrada y salida con `prompt()`, `alert()`, `confirm()` y `console.log()`.
- Cálculo con `new Date().getFullYear()` y mensajes con template literals.