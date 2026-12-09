export function formatINRCompact(amount, decimals = 1) {
  const num = Number(amount);
  if (!Number.isFinite(num)) return "₹0";

  const sign = num < 0 ? "-" : "";
  const abs = Math.abs(num);

  if (abs >= 1_00_00_000) {
    return `${sign}₹${(abs / 1_00_00_000).toFixed(decimals)} Cr`;
  }
  if (abs >= 1_00_000) {
    return `${sign}₹${(abs / 1_00_000).toFixed(decimals)} lakh`;
  }
  if (abs >= 1_000) {
    return `${sign}₹${(abs / 1_000).toFixed(decimals)}k`;
  }
  return `${sign}₹${abs.toLocaleString("en-IN")}`;
}

// Examples:
formatINRCompact(850); // "₹850"
formatINRCompact(25000); // "₹25.0k"
formatINRCompact(150000); // "₹1.5 lakh"
formatINRCompact(12500000); // "₹1.3 Cr"
