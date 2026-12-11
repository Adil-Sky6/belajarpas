import { useState } from "react";
import type { FormEvent } from "react";
import { ArrowRight, Lock, Mail, UserRound } from "lucide-react";
import { validateUserInfo } from "../utils/validate_form";
import type { FormErrors } from "../utils/validate_form";
import type { UserInfo } from "../types/quiz";
import Button from "./button";
import TextField from "./text_field";

interface UserFormProps {
  onSubmit: (user: UserInfo) => void;
}

export default function UserForm({ onSubmit }: UserFormProps) {
  const [user, setUser] = useState<UserInfo>({ name: "", email: "" });
  const [hasSubmitted, setHasSubmitted] = useState(false);

  const errors = validateUserInfo(user);
  // Pesan error baru muncul setelah pengguna menekan tombol
  const visibleErrors: FormErrors = hasSubmitted ? errors : {};

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setHasSubmitted(true);
    if (Object.keys(errors).length === 0) {
      onSubmit({ name: user.name.trim(), email: user.email.trim() });
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="fade-in">
      <span className="mb-5 grid size-12 place-items-center rounded-xl bg-primary/10 text-primary">
        <UserRound size={24} aria-hidden="true" />
      </span>
      <h1 className="text-2xl font-extrabold tracking-[-0.02em] text-heading sm:text-3xl">Satu langkah lagi</h1>
      <p className="mb-8 mt-2">Delapan jawabanmu sudah lengkap. Isi data berikut untuk membuka hasilnya.</p>

      <div className="space-y-5">
        <TextField
          id="name"
          label="Nama lengkap"
          value={user.name}
          placeholder="Contoh: Rani Putri"
          icon={UserRound}
          autoComplete="name"
          isValid={!errors.name}
          error={visibleErrors.name}
          onChange={(name) => setUser({ ...user, name })}
        />
        <TextField
          id="email"
          label="Email"
          type="email"
          value={user.email}
          placeholder="nama@email.com"
          icon={Mail}
          autoComplete="email"
          isValid={!errors.email}
          error={visibleErrors.email}
          onChange={(email) => setUser({ ...user, email })}
        />
      </div>

      <p className="mt-6 flex gap-3 rounded-lg bg-canvas p-4 text-sm leading-6">
        <Lock size={16} aria-hidden="true" className="mt-1 shrink-0 text-primary" />
        <span>
          Nama dipakai untuk menyapamu di halaman hasil, dan email sebagai identitas hasil kuismu. Keduanya
          hanya diproses di browser ini dan tidak dikirim ke server.
        </span>
      </p>

      <Button type="submit" className="mt-6 w-full">
        Lihat Hasil <ArrowRight size={18} aria-hidden="true" />
      </Button>
    </form>
  );
}
