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

export async function GET() {
  try{
    const result = await pool.query(
      `SELECT
          id,
          TO_CHAR(tanggal, 'YYYY-MM-DD') AS tanggal,
          jenis,
          kategori,
          jumlah,
          keterangan
      FROM transaksi
      ORDER BY tanggal DESC, id DESC`
    );
    return NextResponse.json(result.rows);
  }catch (error){
    console.error(error);

    return NextResponse.json(
      {error: "Gagal mengambil data transaksi"},
      {status: 500}
    );
  }
}

export async function DELETE(request: Request){
  try{
    const {searchParams} = new URL(request.url);
    const id = searchParams.get("id");

    if (!id || !/^[1-9]\d*$/.test(id)){
      return NextResponse.json(
        {error: "ID transaksi tidak valid"},
        {status: 400}
      );
    }
    const result = await pool.query(
      "DELETE FROM transaksi WHERE id =$1 RETURNING *",
      [id]
    );

    if(result.rowCount ===0){
      return NextResponse.json(
        {error: "Transaksi tidak ditemukan"},
        {status: 404}
      );
    }
    return NextResponse.json({
      message: "Transaksi berhasil dihapus",
    });
  }catch (error){
    console.error(error);

    return NextResponse.json(
      {error: "Gagal menghapus transaksi"},
      {status: 500}
    );
  }
} 

export async function PUT(request: Request) {
  try{
    const body = await request.json();

    const{
      id,
      tanggal,
      jenis,
      kategori,
      jumlah,
      keterangan,
    } = body;

    if (
      !/^[1-9]\d*$/.test(String(id)) ||
      !tanggal ||
      !["pemasukan", "pengeluaran"].includes(jenis) ||
      !kategori ||
      !Number.isSafeInteger(jumlah) ||
      jumlah <= 0
    ) {
      return NextResponse.json(
        { error: "Data transaksi tidak valid" },
        { status: 400 }
      );
    }
      const result =await pool.query(
        `UPDATE transaksi 
        SET tanggal =$1,
            jenis = $2,
            kategori =$3,
            jumlah = $4,
            keterangan = $5
        WHERE id = $6
        RETURNING *`,
        [
          tanggal,
          jenis,
          kategori,
          jumlah,
          keterangan,
          id,
        ]
      );
      if (result.rowCount===0){
        return NextResponse.json(
          {error: "Transaksi tidak ditemukan"},
          {status: 404}
        );
      }
      return NextResponse.json(result.rows[0]);

    }catch (error){
      console.error(error);

      return NextResponse.json(
        {error: "Gagal memperbarui Transaksi"},
        {status: 500}
      );
  }
}