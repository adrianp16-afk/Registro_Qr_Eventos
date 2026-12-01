import QRCode from 'qrcode';

const buildQRPayload = ({ participantId, eventId }) => {
  if (!participantId || !eventId) {
    throw new Error('participantId and eventId are required to generate the QR code');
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
    throw new Error('The QR code content is not valid');
  }
  if (!parsed.participantId || !parsed.eventId) {
    throw new Error('The QR code does not contain participantId and eventId');
  }
  return parsed;
};