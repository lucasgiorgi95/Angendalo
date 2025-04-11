'use client';
import { useState } from 'react';

export default function CreateStoreForm({ clientId }: { clientId: string }) {
  const [form, setForm] = useState({
    name: '',
    logo_url: '',
    background_color: '',
    description: '',
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const res = await fetch('/api/store/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...form,
          client_id: clientId,
        }),
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.error || 'Error al crear la tienda');

      alert('Tienda creada con éxito!');
      setForm({
        name: '',
        logo_url: '',
        background_color: '',
        description: '',
      });
    } catch (err: any) {
      alert(`Error: ${err.message}`);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full max-w-md mx-auto space-y-6 p-4 sm:p-6 bg-white rounded-2xl shadow-md mt-10"
    >
      <h2 className="text-2xl font-semibold text-center">Crear nueva tienda</h2>

      <div>
        <label className="block text-sm font-medium">Nombre de la tienda</label>
        <input
          type="text"
          name="name"
          value={form.name}
          onChange={handleChange}
          required
          className="mt-1 w-full p-3 rounded-xl border border-gray-300"
        />
      </div>

      <div>
        <label className="block text-sm font-medium">Logo (URL)</label>
        <input
          type="text"
          name="logo_url"
          value={form.logo_url}
          onChange={handleChange}
          className="mt-1 w-full p-3 rounded-xl border border-gray-300"
        />
      </div>

      <div>
        <label className="block text-sm font-medium">Color de fondo</label>
        <input
          type="text"
          name="background_color"
          value={form.background_color}
          onChange={handleChange}
          placeholder="#ffffff"
          className="mt-1 w-full p-3 rounded-xl border border-gray-300"
        />
      </div>

      <div>
        <label className="block text-sm font-medium">Descripción</label>
        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          rows={3}
          className="mt-1 w-full p-3 rounded-xl border border-gray-300"
        />
      </div>

      <button
        type="submit"
        className="w-full bg-green-600 text-white p-3 rounded-xl font-medium hover:bg-green-700 transition"
      >
        Crear tienda
      </button>
    </form>
  );
}
