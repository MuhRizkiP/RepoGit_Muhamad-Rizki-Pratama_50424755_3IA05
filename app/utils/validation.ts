import { CATEGORIES } from "../types/finance";


export function validateTransaction(
    data: unknown
): string | null{

    if (
        typeof data !== "object" ||
        data === null ||
        Array.isArray(data)
    ){
        return "Format data transaksi tidak valid";
    }

    const {
        tanggal,
        jenis,
        kategori,
        jumlah,
        keterangan,
    } = data as Record <string, unknown>;

    if (
        typeof tanggal !== "string" ||
        !/^\d{4}-\d{2}-\d{2}$/.test(tanggal)
    ){
        return "Format tanggal harus YYYY-MM-DD";
    }

    const parseDate = new Date(tanggal);

    if(
        Number.isNaN(parseDate.getTime()) ||
        parseDate.toISOString().slice(0,10) !== tanggal ||
        tanggal.startsWith("0000")
    ){
        return "Tanggal transaksi tidak valid";
    }

    if(
        jenis !== "pemasukan" &&
        jenis !== "pengeluaran"
    ){
        return "Jenis transaksi tidak valid";
    }

    if (
        typeof kategori !== "string"||
        !CATEGORIES.some((item)=> item === kategori)
    ){
        return "Kategori transaksi tidak valid"
    }

    if (
        typeof jumlah !== "number" ||
        !Number.isSafeInteger(jumlah) ||
        jumlah <= 0
    ) {
        return "Nominal harus berupa bilangan bulat positif";
    }

    if (
        typeof keterangan !== "string"||
        keterangan.trim().length === 0
    ){
        return "Keterangan wajib diisi";
    }

    if (keterangan.trim().length>100){
        return "Keterangan maksimal 100 karakter";
    }
return null;
}