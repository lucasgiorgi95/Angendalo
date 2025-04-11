'use client';
import { useState } from 'react';

type Props = {
  onClientCreated: (userId: string) => void;
};

export default function CreateClientForm({ onClientCreated }: Props) {
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    password: '',
    status: 'active',
    phone: '',
    note: '',
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const res = await fetch('/api', {
        method: 'POST',
        body: JSON.stringify(form),
        headers: {
          'Content-Type': 'application/json',
        },
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.error || 'Error al crear el cliente');

      alert('Cliente creado con éxito!');
      onClientCreated(data.user_id); 

      setForm({
        fullName: '',
        email: '',
        password: '',
        phone: '',
        note: '',
        status: 'active',
      });
    } catch (err: any) {
      alert(`Error: ${err.message}`);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full max-w-md mx-auto space-y-6 p-4 sm:p-6 bg-white rounded-2xl shadow-md"
    >
      <h2 className="text-2xl font-semibold text-center">Crear nuevo cliente</h2>

      <div>
        <label className="block text-sm font-medium">Nombre completo</label>
        <input
          type="text"
          name="fullName"
          value={form.fullName}
          onChange={handleChange}
          required
          className="mt-1 w-full p-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div>
        <label className="block text-sm font-medium">Email</label>
        <input
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          required
          className="mt-1 w-full p-3 rounded-xl border border-gray-300"
        />
      </div>

      <div>
        <label className="block text-sm font-medium">Contraseña</label>
        <input
          type="password"
          name="password"
          value={form.password}
          onChange={handleChange}
          required
          className="mt-1 w-full p-3 rounded-xl border border-gray-300"
        />
      </div>

      <div>
        <label className="block text-sm font-medium">Teléfono</label>
        <input
          type="tel"
          name="phone"
          value={form.phone}
          onChange={handleChange}
          className="mt-1 w-full p-3 rounded-xl border border-gray-300"
        />
      </div>

      <div>
        <label className="block text-sm font-medium">Estado de cuenta</label>
        <select
          name="status"
          value={form.status}
          onChange={handleChange}
          className="mt-1 w-full p-3 rounded-xl border border-gray-300"
        >
          <option value="active">Activo</option>
          <option value="inactive">Inactivo</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium">Nota interna</label>
        <textarea
          name="note"
          value={form.note}
          onChange={handleChange}
          rows={3}
          placeholder="Notas o detalles adicionales"
          className="mt-1 w-full p-3 rounded-xl border border-gray-300"
        />
      </div>

      <button
        type="submit"
        className="w-full bg-blue-600 text-white p-3 rounded-xl font-medium hover:bg-blue-700 transition"
      >
        Crear cliente
      </button>
    </form>
  );
}
