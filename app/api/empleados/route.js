import pool from "../../../lib/db";
import { NextResponse } from "next/server";

export async function GET() {
  const result = await pool.query(
    "SELECT * FROM empleado ORDER BY emp_id"
  );

  return NextResponse.json(result.rows);
}

export async function POST(req) {
  const body = await req.json();

  const {
    cedula,
    nombre,
    apellido,
    direccion,
    telefono,
    sangre,
    sueldo,
  } = body;

  await pool.query(
    `
    INSERT INTO empleado(
      emp_cedula,
      emp_nombre,
      emp_apellido,
      emp_direccion,
      emp_telefono,
      emp_tipo_sangre,
      emp_sueldo
    )
    VALUES($1,$2,$3,$4,$5,$6,$7)
    `,
    [
      cedula,
      nombre,
      apellido,
      direccion,
      telefono,
      sangre,
      sueldo,
    ]
  );

  return NextResponse.json({
    mensaje: "Empleado guardado",
  });
}