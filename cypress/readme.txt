# Automatización E2E - Flujo de Compra en Demoblaze

## Descripción

Este proyecto contiene la automatización End-to-End (E2E) del flujo de compra en la aplicación web **Demoblaze**, desarrollada utilizando **Cypress**.

La solución valida el proceso completo de compra de un usuario, desde la selección de productos hasta la confirmación exitosa de la orden.

---

## Objetivo

Automatizar y validar el flujo principal de negocio de la aplicación, garantizando que un usuario pueda:

* Agregar dos productos al carrito.
* Visualizar los productos agregados.
* Completar el formulario de compra.
* Finalizar la compra exitosamente.
* Validar el mensaje de confirmación generado por el sistema.

---

## Tecnologías Utilizadas

* Cypress
* JavaScript
* Node.js
* Page Object Model (POM)
* Fixtures (Datos de prueba)
* Git & GitHub


### Descripción de Componentes

| Componente   | Descripción                                   |
| ------------ | --------------------------------------------- |
| HomePage     | Acciones relacionadas con la página principal |
| CartPage     | Gestión y validación del carrito de compras   |
| PurchasePage | Interacciones con el formulario de compra     |
| Fixtures     | Datos de prueba externos                      |
| Spec E2E     | Caso de prueba principal                      |

---

## Escenario Automatizado

### Compra Exitosa de Dos Productos

**Precondiciones**

* La aplicación Demoblaze se encuentra disponible.
* El usuario puede navegar por el catálogo de productos.

**Flujo Automatizado**

1. Ingresar a la página principal.
2. Seleccionar el primer producto.
3. Agregar producto al carrito.
4. Regresar al catálogo.
5. Seleccionar un segundo producto.
6. Agregar producto al carrito.
7. Acceder al carrito de compras.
8. Verificar la presencia de ambos productos.
9. Iniciar el proceso de compra.
10. Completar el formulario con datos de prueba.
11. Confirmar la compra.
12. Validar mensaje de compra exitosa.

**Resultado Esperado**

```text
Thank you for your purchase!
```

---

## Datos de Prueba

Los datos utilizados durante la ejecución se encuentran externalizados mediante fixtures para facilitar el mantenimiento y reutilización.

Ejemplo:

```json
{
  "name": "Mateo Davalos",
  "country": "Ecuador",
  "city": "Quito",
  "card": "123456789012",
  "month": "06",
  "year": "2026"
}
```

---

## Buenas Prácticas Implementadas

* Aplicación del patrón Page Object Model (POM).
* Separación de datos de prueba mediante Fixtures.
* Código reutilizable y mantenible.
* Validaciones explícitas de resultados esperados.
* Organización modular del proyecto.
* Escalabilidad para futuros escenarios automatizados.

---

## Instalación

Clonar el repositorio:

Instalar dependencias:

```bash
npm install
```

---

## Ejecución

### Ejecución interactiva

```bash
npx cypress open
```

### Ejecución por consola

```bash
npx cypress run
```

### Ejecutar únicamente el escenario desarrollado

```bash
npx cypress run --spec "cypress/e2e/demoblaze_purchase.cy.js"
```
