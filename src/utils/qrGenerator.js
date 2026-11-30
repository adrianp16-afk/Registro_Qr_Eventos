import QRCode from 'qrcode';

const buildQRPayload = ({ participantId, eventId }) => {
  if (!participantId || !eventId) {
    throw new Error('participantId y eventId son obligatorios para generar el QR');
  }
  return JSON.stringify({ participantId: String(participantId), eventId: String(eventId) });
};

export const generateQRDataURL = async (data) =>
  QRCode.toDataURL(buildQRPayload(data), { errorCorrectionLevel: 'M', margin: 2, width: 300 });

export const generateQRBuffer = async (data) =>
  QRCode.toBuffer(buildQRPayload(data), { errorCorrectionLevel: 'M', margin: 2, width: 300 });

export const parseQRPayload = (rawText) => {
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
};