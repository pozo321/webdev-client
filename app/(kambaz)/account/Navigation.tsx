"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAccountContext } from "./AccountContext";

export default function AccountNavigation() {
  const { currentUser } = useAccountContext();
  const links = currentUser
    ? currentUser.role === "ADMIN"
      ? (["profile", "users"] as const)
      : (["profile"] as const)
    : (["signin", "signup"] as const);
  const pathname = usePathname() ?? "";
  return (
    <div id="wd-account-navigation" className="wd list-group rounded-none text-lg">
      {links.map((link) => (
        <Link
          key={link}
          href={`/account/${link}`}
          id={`wd-account-${link}-link`}
          className={
            pathname === `/account/${link}`
              ? "list-group-item active border-0"
              : "list-group-item border-0 text-red-600"
          }
        >
          {link === "signin"
            ? "Signin"
            : link === "signup"
              ? "Signup"
              : link === "users"
                ? "Users"
                : "Profile"}
        </Link>
      ))}
    </div>
  );
}
