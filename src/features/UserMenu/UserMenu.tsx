import { useRef, useState } from "react";
import { useNavigate } from "react-router";

import { Profile } from "../profile";
import { AdminPanel } from "../adminPanel";

import styles from "./UserMenu.module.css";

import { paths } from "@/app/routes/config/paths";
import { useAuth } from "@/features/auth/hooks/useAuth";
import { useClickOutside } from "@/shared/hooks/useClickOutside";
import { Drawer } from "@/shared/ui/Drawer";

const user = {
  email: "oleh@example.com",
  avatarUrl: null,
};

export function UserMenu() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activePanel, setActivePanel] = useState<"profile" | "admin" | null>(
    null,
  );
  const { logout } = useAuth();
  const menuRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useClickOutside(menuRef, () => {
    setIsMenuOpen(false);
    setActivePanel(null);
  });

  const handleLogout = () => {
    logout();
    navigate(paths.auth.login);
  };
  return (
    <div ref={menuRef}>
      <button
        className={styles.avatarButton}
        onClick={() => setIsMenuOpen((value) => !value)}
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

      {isMenuOpen && (
        <nav className={styles.dropdown}>
          <div className={styles.userInfo}>{user.email}</div>

          <button
            className={styles.menuItem}
            onClick={() => {
              setActivePanel("profile");
              setIsMenuOpen(false);
            }}
          >
            Профіль
          </button>

          <button
            className={styles.menuItem}
            onClick={() => {
              setActivePanel("admin");
              setIsMenuOpen(false);
            }}
          >
            Адмін панель
          </button>

          <button className={styles.menuItem} onClick={handleLogout}>
            Вийти
          </button>
        </nav>
      )}

      <Drawer
        title={
          activePanel === "profile"
            ? "Профіль"
            : activePanel === "admin"
              ? "Адмін панель"
              : ""
        }
        open={!!activePanel}
        onClose={() => setActivePanel(null)}
        position="right"
      >
        {activePanel === "profile" && <Profile />}
        {activePanel === "admin" && <AdminPanel />}
      </Drawer>
    </div>
  );
}
