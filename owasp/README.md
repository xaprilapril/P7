# Proyecto OWASP: Solo Cryptographic Failures

Este proyecto ahora esta enfocado unicamente en un punto de OWASP Top 10:

- Cryptographic Failures

Se removio el contador y cualquier parte que no fuera de criptografia, para que el ejemplo quede simple y directo.

## Que problema explica

Un error comun es manejar datos sensibles en texto plano.

Ejemplo inseguro:
- Guardar numero de tarjeta, token o datos personales sin cifrar.

Riesgo:
- Si alguien accede al almacenamiento o trafico sin proteccion, puede leer los datos.

## Que hace esta demo (version simple)

1. El usuario escribe un texto sensible de ejemplo.
2. Escribe una frase secreta.
3. La app deriva una clave usando PBKDF2 con salt aleatorio.
4. La app cifra el texto con AES-GCM usando IV aleatorio.
5. Se muestran `ciphertext`, `salt` e `iv` en Base64.
6. Al descifrar:
	- con frase correcta, recupera el texto,
	- con frase incorrecta, falla de forma controlada.

## Por que esto ayuda a OWASP Cryptographic Failures

1. Evita exponer el valor sensible en claro.
2. Usa algoritmos modernos del navegador (Web Crypto API).
3. Evita reutilizar IV y salt porque se generan aleatorios.
4. AES-GCM aporta confidencialidad e integridad.

## Archivos principales

- `src/app/app.ts`: logica de cifrado y descifrado.
- `src/app/app.html`: interfaz minima de la demo.
- `src/app/app.css`: estilos basicos para legibilidad.

## Comandos utilizados

Creacion inicial del proyecto:

```bash
npx -y @angular/cli@latest new owasp --defaults --skip-git --style=css --routing=false
```

Ejecucion local:

```bash
npm start
```

Build de verificacion:

```powershell
Set-Location "c:\Users\ROG\Documents\Data Science\web-desacopladas\P7\owasp"; npm run build
```

## Como probar

1. Ejecuta la app y abre `http://localhost:4200`.
2. Escribe un texto sensible.
3. Escribe una frase secreta.
4. Pulsa Cifrar y observa el resultado en Base64.
5. Pulsa Descifrar con la misma frase.
6. Cambia la frase y vuelve a descifrar para ver el error.

## Limitaciones (importante)

Esta demo es educativa. No reemplaza una arquitectura real de seguridad.

Para produccion:
1. Usar HTTPS siempre.
2. No exponer secretos reales en el cliente.
3. Disenar gestion de claves en backend/HSM/KMS.
4. Evitar almacenar datos sensibles sin politicas de cifrado y rotacion.
