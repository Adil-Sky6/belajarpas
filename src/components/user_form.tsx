import { useState } from "react";
import type { FormEvent } from "react";
import { validateUserInfo } from "../utils/validate_form";
import type { FormErrors } from "../utils/validate_form";
import type { UserInfo } from "../types/quiz";

interface UserFormProps {
  onSubmit: (user: UserInfo) => void;
}

export default function UserForm({ onSubmit }: UserFormProps) {
  const [user, setUser] = useState<UserInfo>({ name: "", email: "" });
  const [errors, setErrors] = useState<FormErrors>({});

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const newErrors = validateUserInfo(user);
    setErrors(newErrors);
    if (Object.keys(newErrors).length === 0) {
      onSubmit({ name: user.name.trim(), email: user.email.trim() });
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="fade-in">
      <h2 className="mb-2 text-2xl font-bold text-slate-900">Hampir selesai</h2>
      <p className="mb-6 text-slate-600">Isi data berikut untuk melihat hasil kuismu.</p>

      <label className="mb-1 block text-sm font-medium text-slate-700" htmlFor="name">
        Nama lengkap
      </label>
      <input
        id="name"
        value={user.name}
        onChange={(event) => setUser({ ...user, name: event.target.value })}
        className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-600"
      />
      {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name}</p>}

      <label className="mb-1 mt-4 block text-sm font-medium text-slate-700" htmlFor="email">
        Email
      </label>
      <input
        id="email"
        type="email"
        value={user.email}
        onChange={(event) => setUser({ ...user, email: event.target.value })}
        className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-600"
      />
      {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email}</p>}

      <button
        type="submit"
        className="mt-8 w-full rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white shadow-md transition hover:bg-blue-700"
      >
        Lihat Hasil
      </button>
    </form>
  );
}
