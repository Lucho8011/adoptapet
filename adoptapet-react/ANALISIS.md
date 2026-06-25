# ANALISIS

| Elemento de React | ¿Dónde lo usas en este problema? | ¿Por qué es el adecuado? |
| --- | --- | --- |
| Componente | En `App.jsx`, que es la pantalla principal del refugio. | Ayuda a tener todo ordenado y después dividir si se necesita. |
| JSX | En todo el contenido de `App.jsx` (títulos, tarjetas, botones). | Es una forma simple de escribir la vista sin enredarse. |
| Props | Se usarían si la tarjeta de mascota fuera un componente aparte. | Sirven para pasar datos de una mascota a esa tarjeta. |
| Estado (useState) | En los filtros: especie y “solo urgentes”. | Guarda lo que el usuario elige y actualiza la lista. |
| Renderizado de listas (.map + key) | Al mostrar todas las mascotas en la grilla. | Evita repetir código y muestra cada tarjeta. |
| Renderizado condicional | En la etiqueta “Urgente”. | Solo aparece cuando la mascota lo necesita. |


1. Dividir en componentes hace que el trabajo quede más limpio. Si cambia algo, se toca solo esa parte. También se puede reutilizar sin copiar todo. Así es más fácil seguir trabajando.
2. El estado es algo que cambia con lo que hace el usuario, como los filtros. Las props son datos que se pasan a otra parte, por ejemplo a una tarjeta de mascota. Estado = cambia, props = se envía.
