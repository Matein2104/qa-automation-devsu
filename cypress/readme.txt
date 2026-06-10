PROYECTO DE AUTOMATIZACIÓN QA – DEVSU

DESCRIPCIÓN

Este proyecto contiene la solución de los ejercicios de automatización solicitados para la evaluación técnica, incluyendo:

1. Automatización End-to-End (E2E) del flujo de compra en Demoblaze.
2. Automatización de pruebas API para los servicios Signup y Login de Demoblaze.

Las pruebas fueron desarrolladas utilizando Cypress y JavaScript, aplicando el patrón de diseño Page Object Model (POM) para la automatización E2E.

REQUISITOS PREVIOS

Antes de ejecutar el proyecto, verificar que se encuentre instalado:

* Node.js versión 18 o superior.
* npm (incluido con Node.js).
* Visual Studio Code (opcional).
* Navegador Google Chrome.

INSTALACIÓN

1. Clonar o descargar el repositorio.

2. Abrir una terminal en la raíz del proyecto.

3. Instalar las dependencias ejecutando:

npm install

EJECUCIÓN DE PRUEBAS

Abrir Cypress en modo interactivo:

npx cypress open

Una vez abierto Cypress:

* Seleccionar "E2E Testing".
* Elegir el navegador deseado.
* Ejecutar cualquiera de los siguientes archivos:

demoblaze_purchase.cy.js
signup.cy.js
login.cy.js

EJECUCIÓN DESDE CONSOLA

Para ejecutar todas las pruebas automáticamente:

npx cypress run

Para ejecutar una prueba específica:

npx cypress run --spec "cypress/e2e/demoblaze_purchase.cy.js"

npx cypress run --spec "cypress/e2e/api/signup.cy.js"

npx cypress run --spec "cypress/e2e/api/login.cy.js"

ESTRUCTURA DEL PROYECTO

cypress/
│
├── e2e/
│   ├── demoblaze_purchase.cy.js
│   └── api/
│       ├── signup.cy.js
│       └── login.cy.js
│
├── fixtures/
│
├── Pages/
│   ├── HomePage.js
│   ├── CartPage.js
│   └── PurchasePage.js
│
├── support/
│
├── readme.txt
├── conclusiones.txt
└── README.md

CASOS IMPLEMENTADOS

AUTOMATIZACIÓN E2E

* Agregar productos al carrito.
* Validar productos agregados.
* Completar proceso de compra.
* Validar mensaje de confirmación de compra exitosa.

AUTOMATIZACIÓN API

Signup:

* Crear un nuevo usuario.
* Intentar crear un usuario existente.

Login:

* Inicio de sesión con credenciales válidas.
* Inicio de sesión con credenciales inválidas.

OBSERVACIONES

* Los usuarios utilizados en las pruebas API son generados dinámicamente para evitar conflictos entre ejecuciones.
* Las pruebas fueron diseñadas para ejecutarse de forma independiente.
* Se utilizó Cypress como herramienta principal de automatización tanto para UI como para API Testing.

AUTOR

Mateo Sebastián Dávalos
Prueba Técnica QA Automation Engineer
