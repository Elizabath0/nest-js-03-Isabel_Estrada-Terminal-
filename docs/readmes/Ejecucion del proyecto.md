# Ejecución del proyecto

## Verificar instalación de Node.js y npm

Primero, comprueba si tienes instalado **Node.js** y **npm**, y sus versiones:

node -v
npm -v

1. Ve a la página oficial
   https://nodejs.org

2. Descarga la versión LTS (Long Term Support)

3. Ejecuta el instalador y asegúrate de marcar la casilla "Add to PATH"

4. Reinicia la terminal y comprueba nuevamente:
   node -v
   npm -v

## Abre tu terminal y sitúate en la carpeta donde quieras crear el proyecto.

- Ejecuta el siguiente comando (esto usará npx para correr el CLI sin instalarlo globalmente):
  npx @nestjs/cli new nombreTuCarpeta

- Esto creará la carpeta back, añadirá la estructura inicial (src/, test/, package.json, etc.)
- y te pedirá elegir el package manager (npm / yarn / pnpm).

## Entra en el proyecto:

cd back

## Ejecuta la app en modo desarrollo:

npm run start:dev

- Generar módulo
  npx nest g module users

- Generar controlador
  npx nest g controller users

- Generar servicio
  npx nest g service users

- Si compartes tu proyecto y eliminas la carpeta node_modules,
- recuerda que al recibirlo nuevamente debes instalar las dependencias con:

npm install
o
npm i.
