import { Pencil, Lock, LockOpen } from "lucide-react";
import { useState } from "react";

import style from "./AdminPanel.module.css";
import type { User } from "./types/user";
import { UserForm } from "./UserForm";

import { Button } from "@/shared/ui/Button";
import { Input } from "@/shared/ui/input";

const data: User[] = [
  {
    id: 1,
    login: "Олег",
    email: "oleg@example.com",
    role: "admin",
    layers: ["roads", "buildings", "lights", "towers"],
    additionalPermissions: ["read", "edit"],
    lock: true,
  },
  {
    id: 2,
    login: "Іван",
    email: "ivan@example.com",
    role: "user",
    layers: ["roads", "buildings"],
    additionalPermissions: ["read"],
    lock: true,
  },
  {
    id: 3,
    login: "Марія",
    email: "maria@example.com",
    role: "admin",
    layers: ["lights", "towers"],
    additionalPermissions: ["edit"],
    lock: true,
  },
  {
    id: 4,
    login: "Петро",
    email: "petro@example.com",
    role: "operator",
    layers: ["roads"],
    additionalPermissions: [],
    lock: false,
  },
  {
    id: 5,
    login: "Анна",
    email: "anna@example.com",
    role: "manager",
    layers: ["buildings", "lights"],
    additionalPermissions: [],
    lock: false,
  },
];
export function AdminPanel() {
  const [query, setQuery] = useState("");

  const [view, setView] = useState<"list" | "form">("list");
  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  const filteredData = data.filter(
    (user) =>
      user.login.toLowerCase().includes(query.toLowerCase()) ||
      user.email.toLowerCase().includes(query.toLowerCase()),
  );

  if (view === "form") {
    return (
      <UserForm
        user={selectedUser}
        onBack={() => {
          setView("list");
          setSelectedUser(null);
        }}
      />
    );
  }

  return (
    <div className={style.wrapper}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <h2>Користувачі</h2>
        <Button
          variant="primary"
          style={{ width: "auto" }}
          onClick={() => {
            setSelectedUser(null);
            setView("form");
          }}
        >
          Додати користувача
        </Button>
      </div>
      <Input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Пошук..."
      />

      <ul>
        {filteredData.map((user) => (
          <li key={user.id} className={style.item}>
            <div>
              <div>{user.login}</div>
              <div>{user.email}</div>
              <small>{user.role}</small>
            </div>

            <div className={style.actions}>
              <Button
                size="xs"
                onClick={() => {
                  setSelectedUser(user);
                  setView("form");
                }}
              >
                <Pencil size={16} />
              </Button>

              <Button
                variant={user.lock ? "confirm" : "cancel"}
                size="xs"
                title={user.lock ? "Розблокувати" : "Заблокувати"}
              >
                {user.lock ? <LockOpen size={16} /> : <Lock size={16} />}
              </Button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
