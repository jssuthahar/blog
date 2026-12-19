import QRCode from 'qrcode';

async function qrSvg(data, { size = 200, margin = 2 } = {}) {
  return QRCode.toString(data, {
    type: "svg",
    errorCorrectionLevel: "M",
    margin,
    width: size,
    color: { dark: "#0b1220", light: "#ffffff" }
  });
}

export { qrSvg as q };
