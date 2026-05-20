# Node Inicial

Para crear la estructura inical de Node se utiliza el gestor de paquetes NPM `npm init`. Pero en nuestro caso ya daremos le proyecto con los archivos minimos necesarios (pachage.json i app.js).

1. Arrancar el contendor de Node

`docker compose up -d`

2. La primera vez, debereis de instalar las dependencias. Como estamos dentro de un contendor, debereis de ejecutar el siguiente comando dentro del contenedor **no en el terminal de vuestro host**

`npm install`

Esto creará una carpeta **node_modules** que **nunca deberemos de subir a git**. Por lo tanto es importante la utilización de `.gitignore` en los projectos de node.

3. Inicializamos nuestro servidor de Node en modalidad desarrollador. De esta manera los cambios efectuados en el codigo se van renderizando automaticamente.

`npm run dev`

4. Fijate bien en la consola para ver si hay errores de ejecución. Ten presente la necesidad de paquetes complementarios a la instalación inicial de NODE.

`npm install express --save`

5. Busca en internet (no chatgpt) para que sirve el paquete "body-parser".