"use client";

import { useEffect, useState } from "react";
import { FaTrash, FaEdit, FaPlus } from "react-icons/fa";

export default function Empleados() {

  const [empleados,setEmpleados] = useState([]);

  const [form,setForm] = useState({
    cedula:"",
    nombre:"",
    apellido:"",
    direccion:"",
    telefono:"",
    sangre:"",
    sueldo:""
  });

  const cargarEmpleados = async () => {

    const res = await fetch("/api/empleados");

    const data = await res.json();

    setEmpleados(data);
  };

  useEffect(() => {
    cargarEmpleados();
  }, []);

  const guardar = async () => {

    await fetch("/api/empleados",{
      method:"POST",
      headers:{
        "Content-Type":"application/json"
      },
      body:JSON.stringify(form)
    });

    cargarEmpleados();

    setForm({
      cedula:"",
      nombre:"",
      apellido:"",
      direccion:"",
      telefono:"",
      sangre:"",
      sueldo:""
    });
  };

  const eliminar = async(id)=>{

    if(!confirm("¿Está seguro de eliminar este empleado?"))
      return;

    await fetch(`/api/empleados/${id}`,{
      method:"DELETE"
    });

    cargarEmpleados();
  };

  return (
    <div className="container mt-4">

      <h2>Gestión de Empleados</h2>

      <div className="card p-3 mb-4">

        <input
          className="form-control mb-2"
          placeholder="Cédula"
          value={form.cedula}
          onChange={(e)=>
            setForm({...form,cedula:e.target.value})
          }
        />

        <input
          className="form-control mb-2"
          placeholder="Nombre"
          value={form.nombre}
          onChange={(e)=>
            setForm({...form,nombre:e.target.value})
          }
        />

        <input
          className="form-control mb-2"
          placeholder="Apellido"
          value={form.apellido}
          onChange={(e)=>
            setForm({...form,apellido:e.target.value})
          }
        />

        <button
          className="btn btn-success"
          onClick={guardar}
        >
          <FaPlus /> Guardar
        </button>

      </div>

      <table className="table table-striped">

        <thead>
          <tr>
            <th>Cédula</th>
            <th>Nombre</th>
            <th>Apellido</th>
            <th>Acciones</th>
          </tr>
        </thead>

        <tbody>

          {empleados.map((emp)=>(
            <tr key={emp.emp_id}>
              <td>{emp.emp_cedula}</td>
              <td>{emp.emp_nombre}</td>
              <td>{emp.emp_apellido}</td>

              <td>

                <button
                  className="btn btn-danger"
                  onClick={()=>
                    eliminar(emp.emp_id)
                  }
                >
                  <FaTrash />
                </button>

              </td>
            </tr>
          ))}

        </tbody>

      </table>

    </div>
  );
}