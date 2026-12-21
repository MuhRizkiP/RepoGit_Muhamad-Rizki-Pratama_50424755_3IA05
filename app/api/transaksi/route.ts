import pool from "@/lib/db";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { tanggal, jenis, kategori, jumlah, keterangan } = body;

    if (!tanggal || !jenis || !jumlah) {
      return NextResponse.json(
        { error: "Data wajib belum lengkap" },
        { status: 400 }
      );
    }

    const result = await pool.query(
      `INSERT INTO transaksi (tanggal, jenis, kategori, jumlah, keterangan)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *`,
      [tanggal, jenis, kategori, jumlah, keterangan]
    );

    return NextResponse.json(result.rows[0], { status: 201 });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Gagal menyimpan transaksi" },
      { status: 500 }
    );
  }
}