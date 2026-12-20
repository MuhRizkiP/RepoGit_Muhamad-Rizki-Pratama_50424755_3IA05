const BULAN_PENDEK = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "Mei",
  "Jun",
  "Jul",
  "Agu",
  "Sep",
  "Okt",
  "Nov",
  "Des",
];

const BULAN_PANJANG = [
  "Januari",
  "Februari",
  "Maret",
  "April",
  "Mei",
  "Juni",
  "Juli",
  "Agustus",
  "September",
  "Oktober",
  "November",
  "Desember",
];

export function formatRupiah(amount: number): string {
  const absFormatted = new Intl.NumberFormat("id-ID").format(Math.abs(amount));
  return amount < 0 ? `-Rp ${absFormatted}` : `Rp ${absFormatted}`;
}

export function formatTanggalPendek(isoDate: string): string {
  const parts = isoDate.split("-");
  if (parts.length !== 3) return isoDate;
  const [year, monthStr, day] = parts;
  const monthIndex = Number(monthStr) - 1;
  const monthName = BULAN_PENDEK[monthIndex] ?? monthStr;
  return `${day} ${monthName} ${year}`;
}

export function formatBulanLabel(yyyyMm: string): string {
  const parts = yyyyMm.split("-");
  if (parts.length !== 2) return yyyyMm;
  const [year, monthStr] = parts;
  const monthIndex = Number(monthStr) - 1;
  const monthName = BULAN_PANJANG[monthIndex] ?? monthStr;
  return `${monthName} ${year}`;
}

export function getMonthKey(isoDate: string): string {
  return isoDate.slice(0, 7);
}
