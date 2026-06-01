import pool from "../../../lib/db";
import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const { correo, clave } = await req.json();

    const result = await pool.query(
      `
      SELECT *
      FROM usuario
      WHERE usu_correo = $1
      AND usu_clave = $2
      AND usu_estado = 'A'
      `,
      [correo, clave]
    );

    return NextResponse.json({
      ok: result.rows.length > 0,
      data: result.rows,
    });
  } catch (error) {
    console.error("ERROR LOGIN:", error);

    return NextResponse.json(
      {
        ok: false,
        error: error.message,
      },
      { status: 500 }
    );
  }
}
