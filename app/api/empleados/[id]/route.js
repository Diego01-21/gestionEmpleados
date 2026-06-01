import pool from "@/lib/db";
import { NextResponse } from "next/server";

export async function PUT(req, { params }) {

  const { id } = params;

  const body = await req.json();

  await pool.query(
    `
    UPDATE empleado
    SET
      emp_cedula=$1,
      emp_nombre=$2,
      emp_apellido=$3,
      emp_direccion=$4,
      emp_telefono=$5,
      emp_tipo_sangre=$6,
      emp_sueldo=$7
    WHERE emp_id=$8
    `,
    [
      body.cedula,
      body.nombre,
      body.apellido,
      body.direccion,
      body.telefono,
      body.sangre,
      body.sueldo,
      id
    ]
  );

  return NextResponse.json({
    mensaje: "Actualizado"
  });
}

export async function DELETE(req,{params}) {

  const { id } = params;

  await pool.query(
    "DELETE FROM empleado WHERE emp_id=$1",
    [id]
  );

  return NextResponse.json({
    mensaje:"Eliminado"
  });
}