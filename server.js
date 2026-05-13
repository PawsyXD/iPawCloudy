const express = require('express');
const nodemailer = require('nodemailer');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static('public'));

const requiredFields = [
  'userName',
  'userEmail',
  'serverName',
  'minecraftEdition',
  'gameVersion',
  'serverType',
  'modsPluginsUse',
  'approxPlayers'
];

function validateRequest(payload) {
  return requiredFields.every((field) => payload[field] && String(payload[field]).trim() !== '');
}

app.post('/api/request', async (req, res) => {
  const data = req.body;

  if (!validateRequest(data)) {
    return res.status(400).json({
      message: 'Faltan campos obligatorios en el formulario.'
    });
  }

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: process.env.SMTP_SECURE === 'true',
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS
    }
  });

  const modsPluginsDetail = data.modsPluginsUse === 'Sí' ? data.modsPluginsDetail || 'No especificado' : 'No usa';

  const textBody = [
    'Nueva solicitud de servidor iPawCloudy',
    `Nombre del usuario: ${data.userName}`,
    `Correo electrónico del usuario: ${data.userEmail}`,
    `Nombre del servidor: ${data.serverName}`,
    `Versión de Minecraft (Java o Bedrock): ${data.minecraftEdition}`,
    `Versión específica del juego: ${data.gameVersion}`,
    `Tipo de servidor: ${data.serverType}`,
    `Uso de mods o plugins: ${data.modsPluginsUse}`,
    `Cuáles mods/plugins: ${modsPluginsDetail}`,
    `Número aproximado de jugadores: ${data.approxPlayers}`,
    `Comentarios adicionales: ${data.additionalComments || 'Sin comentarios'}`
  ].join('\n');

  try {
    await transporter.sendMail({
      from: process.env.SMTP_FROM || process.env.SMTP_USER,
      to: 'jacobitostars@gmail.com',
      replyTo: data.userEmail,
      subject: `Solicitud de servidor: ${data.serverName}`,
      text: textBody
    });

    return res.status(200).json({
      message: 'Solicitud enviada correctamente. El administrador creará el servidor manualmente.'
    });
  } catch (error) {
    console.error('Error al enviar correo:', error);
    return res.status(500).json({
      message: 'No se pudo enviar la solicitud. Intenta nuevamente más tarde.'
    });
  }
});

app.listen(PORT, () => {
  console.log(`iPawCloudy corriendo en http://localhost:${PORT}`);
});
