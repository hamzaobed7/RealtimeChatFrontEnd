import { useState } from "react";
import useAuth from "../Hooks/useAuth";

export default function Signup() {
  const { register } = useAuth();

  const [form, setForm] = useState({
    name: "",

    email: "",
    phone_number: "",
    password: "",
  });

  const submit = async (e) => {
    e.preventDefault();

    await register(form);
  };

  return (
    <form onSubmit={submit}>
      <input
        placeholder="Name"
        value={form.name}
        onChange={(e) =>
          setForm({
            ...form,
            name: e.target.value,
          })
        }
      />

      <input
        placeholder="Email"
        value={form.email}
        onChange={(e) =>
          setForm({
            ...form,
            email: e.target.value,
          })
        }
      />
      <input
        type="text"
        placeholder="phone"
        value={form.phone_number}
        onChange={(e) =>
          setForm({
            ...form,
            phone_number: e.target.value,
          })
        }
      />
      <input
        type="password"
        placeholder="Password"
        value={form.password}
        onChange={(e) =>
          setForm({
            ...form,
            password: e.target.value,
          })
        }
      />

      <button>Register</button>
    </form>
  );
}
