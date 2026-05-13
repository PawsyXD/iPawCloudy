# iPawCloudy

Aplicación web para solicitar servidores gratuitos de Minecraft bajo revisión manual.

## Ejecutar localmente

1. Instala dependencias:

```bash
npm install
```

2. Configura variables de entorno:

```bash
cp .env.example .env
```

3. Inicia el servidor:

```bash
npm start
```

Abre `http://localhost:3000`.

## Flujo

- El usuario completa el formulario.
- Al presionar **Create My Server**, el sistema envía un correo a `jacobitostars@gmail.com` con toda la solicitud.
- El servidor **no se crea automáticamente**; el administrador lo crea manualmente.
