const QRCode = require('qrcode');

function buildQRPayload({ participantId, eventId }) {
  if (!participantId || !eventId) {
    throw new Error('participantId y eventId son obligatorios para generar el QR');
  }
  return JSON.stringify({
    participantId: String(participantId),
    eventId: String(eventId),
  });
}

async function generateQRDataURL(data) {
  const payload = buildQRPayload(data);
  return QRCode.toDataURL(payload, {
    errorCorrectionLevel: 'M',
    margin: 2,
    width: 300,
  });
}

async function generateQRBuffer(data) {
  const payload = buildQRPayload(data);
  return QRCode.toBuffer(payload, {
    errorCorrectionLevel: 'M',
    margin: 2,
    width: 300,
  });
}

function parseQRPayload(rawText) {
  let parsed;
  try {
    parsed = JSON.parse(rawText);
  } catch {
    throw new Error('El contenido del QR no es válido');
  }
  if (!parsed.participantId || !parsed.eventId) {
    throw new Error('El QR no contiene participantId y eventId');
  }
  return parsed;
}

module.exports = { generateQRDataURL, generateQRBuffer, parseQRPayload };