'use client';

import { useEffect, useState } from 'react';
import { addDoc, collection, deleteDoc, doc, getDocs, updateDoc } from 'firebase/firestore';
import { db } from '../firebase/firebase.config';

type Employee = {
  id: string;
  nombre: string;
  puesto: string;
  departamento: string;
  salario: number;
};

export default function Home() {
  const [nombre, setNombre] = useState('');
  const [puesto, setPuesto] = useState('');
  const [departamento, setDepartamento] = useState('');
  const [salario, setSalario] = useState('');
  const [employees, setEmployees] = useState<Employee[]>([]);

  const fetchEmployees = async () => {
    const snapshot = await getDocs(collection(db, 'employees'));
    setEmployees(
      snapshot.docs.map((employeeDoc) => {
        const data = employeeDoc.data();
        return {
          id: employeeDoc.id,
          nombre: String(data.nombre ?? ''),
          puesto: String(data.puesto ?? ''),
          departamento: String(data.departamento ?? ''),
          salario: Number(data.salario ?? 0),
        };
      })
    );
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  const resetForm = () => {
    setNombre('');
    setPuesto('');
    setDepartamento('');
    setSalario('');
  };

  const handleAddEmployee = async () => {
    const parsedSalary = Number(salario);
    if (!nombre.trim() || !puesto.trim() || !departamento.trim() || Number.isNaN(parsedSalary)) {
      return;
    }

    await addDoc(collection(db, 'employees'), {
      nombre: nombre.trim(),
      puesto: puesto.trim(),
      departamento: departamento.trim(),
      salario: parsedSalary,
    });

    resetForm();
    fetchEmployees();
  };

  const handleDeleteEmployee = async (id: string) => {
    if (!id) return;
    await deleteDoc(doc(db, 'employees', id));
    fetchEmployees();
  };

  const handleEditEmployee = async (employee: Employee) => {
    const nuevoNombre = window.prompt('Nuevo nombre', employee.nombre);
    if (!nuevoNombre?.trim()) return;

    const nuevoPuesto = window.prompt('Nuevo puesto', employee.puesto);
    if (!nuevoPuesto?.trim()) return;

    const nuevoDepartamento = window.prompt('Nuevo departamento', employee.departamento);
    if (!nuevoDepartamento?.trim()) return;

    const nuevoSalarioTexto = window.prompt('Nuevo salario', String(employee.salario));
    const nuevoSalario = Number(nuevoSalarioTexto);
    if (Number.isNaN(nuevoSalario)) return;

    await updateDoc(doc(db, 'employees', employee.id), {
      nombre: nuevoNombre.trim(),
      puesto: nuevoPuesto.trim(),
      departamento: nuevoDepartamento.trim(),
      salario: nuevoSalario,
    });

    fetchEmployees();
  };

  return (
    <div className="font-sans min-h-screen p-8 sm:p-20">
      <h1 className="text-3xl font-bold mb-6">Tabla de Empleados</h1>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-2 mb-6">
        <input
          type="text"
          className="border-2 px-2 py-1"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          placeholder="Nombre"
        />
        <input
          type="text"
          className="border-2 px-2 py-1"
          value={puesto}
          onChange={(e) => setPuesto(e.target.value)}
          placeholder="Puesto"
        />
        <input
          type="text"
          className="border-2 px-2 py-1"
          value={departamento}
          onChange={(e) => setDepartamento(e.target.value)}
          placeholder="Departamento"
        />
        <input
          type="number"
          className="border-2 px-2 py-1"
          value={salario}
          onChange={(e) => setSalario(e.target.value)}
          placeholder="Salario"
        />
        <button className="border p-2" onClick={handleAddEmployee}>
          Agregar
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse border border-gray-300">
          <thead>
            <tr className="bg-gray-100">
              <th className="border border-gray-300 px-3 py-2 text-left">Nombre</th>
              <th className="border border-gray-300 px-3 py-2 text-left">Puesto</th>
              <th className="border border-gray-300 px-3 py-2 text-left">Departamento</th>
              <th className="border border-gray-300 px-3 py-2 text-left">Salario</th>
              <th className="border border-gray-300 px-3 py-2 text-left">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {employees.map((employee) => (
              <tr key={employee.id}>
                <td className="border border-gray-300 px-3 py-2">{employee.nombre}</td>
                <td className="border border-gray-300 px-3 py-2">{employee.puesto}</td>
                <td className="border border-gray-300 px-3 py-2">{employee.departamento}</td>
                <td className="border border-gray-300 px-3 py-2">{employee.salario}</td>
                <td className="border border-gray-300 px-3 py-2 flex gap-2">
                  <button
                    className="p-2 border bg-yellow-500 text-white cursor-pointer"
                    onClick={() => handleEditEmployee(employee)}
                  >
                    Editar
                  </button>
                  <button
                    className="p-2 border bg-red-500 text-white cursor-pointer"
                    onClick={() => handleDeleteEmployee(employee.id)}
                  >
                    Eliminar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}