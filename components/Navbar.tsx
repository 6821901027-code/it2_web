
"use client";

import Link from "next/link";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

type User = {
  name: string;
  email: string;
  role: "admin" | "user";
};


export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  // const [open, setOpen] = useState(false);

  useEffect(() => {
    async function loadUser() {
      const res = await fetch("/api/auth/me");
      const data = await res.json();
      setUser(data.user);
    }

    loadUser();
  }, []);

  async function logout() {
    await fetch("/api/auth/logout", {
      method: "POST",
    });

    setUser(null);
    router.push("/login");
    router.refresh();
  }


  return (
    <nav className="navbar">
      <div className="container">
        <Link href="/" className="logo">
          Logistics web
        </Link>

        <button className="menu-btn" onClick={() => setMenuOpen(!menuOpen)}>
          ☰
        </button>

        <ul className={menuOpen ? "nav-links active" : "nav-links"}>
          <li>
            <Link href="/">หน้าหลัก</Link>
          </li>
          <li>
            <Link href="/about">เกี่ยวกับเรา</Link>
          </li>

          {user && (
            <li>
              <Link href="/dashboard">Dashboard</Link>
            </li>
          )}

          {user?.role === "admin" && (
            <>
            <li>
              <Link href="/admin/users">Admin</Link>
            </li>
            <li>
              <Link href="/admin/blogs">บทความ</Link>
            </li>
            <li>
              <Link href="/admin/categories">เพิ่มประเภทสินค้า</Link>
            </li>
            <li>
              <Link href="/admin/products">เพิ่มสินค้า</Link>
            </li>
            </>
          )}

          {!user ? (
            <>
              <li>
                <Link href="/login">Login</Link>
              </li>
              <li>
                <Link href="/register" className="btn-register">
                  Register
                </Link>
              </li>
            </>
          ) : (
            <>
              <li className="user-info">
                <Link href="/profile"> 
                  {user.name} ({user.role})
                </Link>
              </li>
              <li>
                <button onClick={logout} className="btn-logout">
                  Logout
                </button>
              </li>
            </>
          )}

        </ul>
      </div>
    </nav>
  );
}