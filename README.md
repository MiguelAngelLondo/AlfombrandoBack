# 📦 Express TypeScript API

API REST construida con **Node.js**, **Express** y **TypeScript**, con autenticación mediante JWT, validaciones robustas y conexión a base de datos MySQL.

## 🚀 Tecnologías y librerías usadas

- **[Express](https://expressjs.com/)** → Framework minimalista para Node.js.
- **[TypeScript](https://www.typescriptlang.org/)** → Tipado estático y compilación a JavaScript.
- **[MySQL2](https://www.npmjs.com/package/mysql2)** → Cliente para MySQL con soporte de promesas.
- **[bcryptjs](https://www.npmjs.com/package/bcryptjs)** → Hash y verificación de contraseñas.
- **[jsonwebtoken](https://www.npmjs.com/package/jsonwebtoken)** → Autenticación con tokens JWT.
- **[express-validator](https://express-validator.github.io/)** → Validación y sanitización de datos.
- **[dotenv](https://www.npmjs.com/package/dotenv)** → Gestión de variables de entorno.
- **[cors](https://www.npmjs.com/package/cors)** → Configuración de seguridad para peticiones externas.
- **[@types/*](https://www.npmjs.com/~types)** → Tipos para TypeScript de las dependencias usadas.



## 📂 Estructura de carpetas recomendada

src/
│── controllers/ # Controladores para manejar la lógica de negocio
│── middlewares/ # Middlewares como autenticación y validaciones
│── models/ # Modelos y consultas a la base de datos
│── routes/ # Definición de rutas
│── utils/ # Funciones reutilizables
│── app.ts # Punto de entrada principal
│
.env # Variables de entorno
package.json
tsconfig.json


---

## ⚙️ Instalación

Clona el repositorio e instala dependencias:

git clone https://github.com/usuario/express-typescript-api.git
cd express-typescript-api
npm install


## 🔑 Configuración de variables de entorno

Crea un archivo .env en la raíz con el siguiente contenido:

PORT=3000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=tu_contraseña
DB_NAME=nombre_base_datos
JWT_SECRET=clave_secreta_segura


 ## Ejecutar Proyecto

tsc -w   # Compila el código TypeScript a JavaScript en /dist
node dist/app        # Inicia el servidor con la versión compilada
npm test         # (Pendiente) Ejecuta las pruebas
