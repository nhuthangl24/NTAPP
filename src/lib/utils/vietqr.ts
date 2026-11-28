function tlv(id: string, value: string): string {
  const len = String(value.length).padStart(2, "0");
  return `${id}${len}${value}`;
}

/**
 * Standard CRC-16/CCITT-FALSE (polynomial 0x1021, initial value 0xFFFF)
 * required by EMVCo / NAPAS VietQR tag 63.
 */
function crc16CcittFalse(payload: string): string {
  let crc = 0xffff;
  for (let i = 0; i < payload.length; i += 1) {
    crc ^= payload.charCodeAt(i) << 8;
    for (let bit = 0; bit < 8; bit += 1) {
      if ((crc & 0x8000) !== 0) {
        crc = ((crc << 1) ^ 0x1021) & 0xffff;
      } else {
        crc = (crc << 1) & 0xffff;
      }
    }
  }
  return crc.toString(16).toUpperCase().padStart(4, "0");
}

export interface VietQrPayloadInput {
  bin: string;
  accountNo: string;
  amount?: number;
  note?: string;
}

/**
 * Generates an EMVCo / NAPAS 24/7 VietQR payload string locally.
 * Matches api.vietqr.io byte-for-byte.
 */
export function buildVietQrPayload({
  bin,
  accountNo,
  amount,
  note,
}: VietQrPayloadInput): string {
  const cleanAccount = accountNo.replace(/\s+/g, "");
  const cleanBin = bin.replace(/\s+/g, "");

  // Tag 38: Merchant Account Information (NAPAS GUID + Beneficiary Bank/Account + Service Code)
  const beneficiaryInfo = `${tlv("00", cleanBin)}${tlv("01", cleanAccount)}`;
  const napasField = `${tlv("00", "A000000727")}${tlv("01", beneficiaryInfo)}${tlv("02", "QRIBFTTA")}`;

  const parts: string[] = [
    tlv("00", "01"), // Payload Format Indicator
    tlv("01", amount && amount > 0 ? "12" : "11"), // 11 = static, 12 = dynamic amount
    tlv("38", napasField),
    tlv("53", "704"), // Currency Code: VND (ISO 4217 = 704)
  ];

  if (amount && amount > 0) {
    parts.push(tlv("54", String(Math.round(amount))));
  }

  parts.push(tlv("58", "VN")); // Country Code

  if (note && note.trim()) {
    const cleanNote = note.trim().slice(0, 50);
    parts.push(tlv("62", tlv("08", cleanNote)));
  }

  const bodyWithoutCrc = `${parts.join("")}6304`;
  const crc = crc16CcittFalse(bodyWithoutCrc);
  return `${bodyWithoutCrc}${crc}`;
}
