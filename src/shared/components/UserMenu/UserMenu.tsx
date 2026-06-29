import { useRef, useState } from "react";
import { NavLink, useNavigate } from "react-router";

import styles from "./UserMenu.module.css";

import { paths } from "@/app/routes/config/paths";
import { useAuth } from "@/features/auth/hooks/useAuth";
import { useClickOutside } from "@/shared/hooks/useClickOutside";
const user = {
  email: "oleh@example.com",
  avatarUrl: null,
};

// "https://i.pravatar.cc/150?img=12"

const links = [
  { to: paths.home, label: "Карта" },
  { to: paths.profile, label: "Профіль" },
];
export function UserMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const { logout } = useAuth();
  const menuRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useClickOutside(menuRef, () => {
    setIsOpen(false);
  });

  const handleLogout = () => {
    logout();
    navigate(paths.auth.login);
  };
  return (
    <div ref={menuRef}>
      <button
        className={styles.avatarButton}
        onClick={() => setIsOpen((value) => !value)}
      >
        {user.avatarUrl ? (
          <img
            src={user.avatarUrl}
            alt="Avatar"
            className={styles.avatarImage}
          />
        ) : (
          user?.email[0]?.toUpperCase()
        )}
      </button>

      {isOpen && (
        <nav className={styles.dropdown}>
          <div className={styles.userInfo}>
            <div className={styles.email}>{user.email}</div>
          </div>
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `${styles.menuItem} ${isActive ? styles.active : ""}`
              }
            >
              {link.label}
            </NavLink>
          ))}

          <button
            type="button"
            className={styles.menuItem}
            onClick={handleLogout}
          >
            Вийти
          </button>
        </nav>
      )}
    </div>
  );
}
