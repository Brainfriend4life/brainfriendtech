
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search, X, Users } from "lucide-react";

type User = {
  id: string;
  fullName: string;
  email: string;
  phone: string | null;
  role: string;
  status: string;
  walletBalance: number;
};

export default function AdminUsersSearch({
  users,
}: {
  users: User[];
}) {
  const [search, setSearch] = useState("");

  const filteredUsers = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return users;

    return users.filter((user) =>
      [
        user.fullName,
        user.email,
        user.phone || "",
        user.role,
        user.status,
      ].some((value) =>
        value.toLowerCase().includes(query)
      )
    );
  }, [users, search]);

  function formatMoney(value: number) {
    return `₦${value.toLocaleString("en-NG", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
  }

  return (
    <div className="space-y-5">

      {/* SEARCH BAR */}

      <div className="relative">

        <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />

        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search users by name, email, phone..."
          aria-label="Search users"
          className="h-12 w-full rounded-xl border border-border bg-background pl-12 pr-12 text-sm text-foreground outline-none transition placeholder:text-muted-foreground focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
        />

        {search && (
          <button
            type="button"
            onClick={() => setSearch("")}
            aria-label="Clear search"
            className="absolute right-4 top-1/2 -translate-y-1/2 rounded-md p-1 text-muted-foreground transition hover:bg-muted hover:text-foreground"
          >
            <X className="h-5 w-5" />
          </button>
        )}

      </div>

      {/* RESULTS COUNT */}

      <div className="flex flex-wrap items-center justify-between gap-2">

        <p className="text-sm text-muted-foreground">
          Showing{" "}
          <span className="font-bold text-foreground">
            {filteredUsers.length.toLocaleString()}
          </span>{" "}
          of {users.length.toLocaleString()} users
        </p>

        {search && (
          <button
            type="button"
            onClick={() => setSearch("")}
            className="text-sm font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
          >
            Clear search
          </button>
        )}

      </div>

      {/* DESKTOP TABLE */}

      <div className="hidden overflow-x-auto rounded-xl border border-border md:block">

        <table className="w-full">

          <thead className="bg-muted/60">

            <tr>
              <th className="whitespace-nowrap px-6 py-4 text-left text-sm font-semibold text-muted-foreground">
                User
              </th>

              <th className="whitespace-nowrap px-6 py-4 text-left text-sm font-semibold text-muted-foreground">
                Phone
              </th>

              <th className="whitespace-nowrap px-6 py-4 text-left text-sm font-semibold text-muted-foreground">
                Role
              </th>

              <th className="whitespace-nowrap px-6 py-4 text-left text-sm font-semibold text-muted-foreground">
                Status
              </th>

              <th className="whitespace-nowrap px-6 py-4 text-left text-sm font-semibold text-muted-foreground">
                Wallet
              </th>

              <th className="whitespace-nowrap px-6 py-4 text-right text-sm font-semibold text-muted-foreground">
                Action
              </th>
            </tr>

          </thead>

          <tbody className="divide-y divide-border">

            {filteredUsers.map((user) => (

              <tr
                key={user.id}
                className="transition-colors hover:bg-muted/40"
              >

                {/* USER */}

                <td className="px-6 py-4">

                  <div className="min-w-0">

                    <p className="truncate font-semibold text-foreground">
                      {user.fullName}
                    </p>

                    <p className="truncate text-sm text-muted-foreground">
                      {user.email}
                    </p>

                  </div>

                </td>

                {/* PHONE */}

                <td className="px-6 py-4 text-sm text-muted-foreground">
                  {user.phone || "—"}
                </td>

                {/* ROLE */}

                <td className="px-6 py-4">

                  <span
                    className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                      user.role === "ADMIN"
                        ? "bg-purple-100 text-purple-700 dark:bg-purple-500/15 dark:text-purple-300"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {user.role}
                  </span>

                </td>

                {/* STATUS */}

                <td className="px-6 py-4">

                  <span
                    className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                      user.status === "ACTIVE"
                        ? "bg-green-100 text-green-700 dark:bg-green-500/15 dark:text-green-300"
                        : user.status === "SUSPENDED"
                        ? "bg-red-100 text-red-700 dark:bg-red-500/15 dark:text-red-300"
                        : "bg-yellow-100 text-yellow-700 dark:bg-yellow-500/15 dark:text-yellow-300"
                    }`}
                  >
                    {user.status}
                  </span>

                </td>

                {/* WALLET */}

                <td className="px-6 py-4 font-semibold text-indigo-600 dark:text-indigo-400">
                  {formatMoney(user.walletBalance)}
                </td>

                {/* ACTION */}

                <td className="px-6 py-4 text-right">

                  <Link
                    href={`/dashboard/admin/users/${user.id}`}
                    className="inline-flex items-center rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 dark:bg-indigo-500 dark:hover:bg-indigo-400"
                  >
                    View
                  </Link>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

      {/* MOBILE USERS */}

      <div className="divide-y divide-border rounded-xl border border-border md:hidden">

        {filteredUsers.map((user) => (

          <div
            key={user.id}
            className="space-y-4 p-5 transition-colors hover:bg-muted/40"
          >

            {/* USER INFO */}

            <div>

              <p className="font-semibold text-foreground">
                {user.fullName}
              </p>

              <p className="mt-1 break-all text-sm text-muted-foreground">
                {user.email}
              </p>

            </div>

            {/* PHONE + WALLET */}

            <div className="grid grid-cols-2 gap-3 rounded-xl border border-border bg-muted/50 p-4">

              <div className="min-w-0">

                <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                  Phone
                </p>

                <p className="mt-1 truncate text-sm font-medium text-foreground">
                  {user.phone || "—"}
                </p>

              </div>

              <div className="min-w-0">

                <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                  Wallet
                </p>

                <p className="mt-1 truncate text-sm font-semibold text-indigo-600 dark:text-indigo-400">
                  {formatMoney(user.walletBalance)}
                </p>

              </div>

            </div>

            {/* BADGES */}

            <div className="flex flex-wrap gap-2">

              <span
                className={`rounded-full px-3 py-1 text-xs font-semibold ${
                  user.role === "ADMIN"
                    ? "bg-purple-100 text-purple-700 dark:bg-purple-500/15 dark:text-purple-300"
                    : "bg-muted text-muted-foreground"
                }`}
              >
                {user.role}
              </span>

              <span
                className={`rounded-full px-3 py-1 text-xs font-semibold ${
                  user.status === "ACTIVE"
                    ? "bg-green-100 text-green-700 dark:bg-green-500/15 dark:text-green-300"
                    : user.status === "SUSPENDED"
                    ? "bg-red-100 text-red-700 dark:bg-red-500/15 dark:text-red-300"
                    : "bg-yellow-100 text-yellow-700 dark:bg-yellow-500/15 dark:text-yellow-300"
                }`}
              >
                {user.status}
              </span>

            </div>

            {/* ACTION */}

            <Link
              href={`/dashboard/admin/users/${user.id}`}
              className="flex w-full items-center justify-center rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 dark:bg-indigo-500 dark:hover:bg-indigo-400"
            >
              View User
            </Link>

          </div>

        ))}

      </div>

      {/* EMPTY STATE */}

      {filteredUsers.length === 0 && (

        <div className="rounded-xl border border-dashed border-border px-5 py-14 text-center">

          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-muted">

            <Users className="h-7 w-7 text-muted-foreground" />

          </div>

          <h3 className="mt-4 font-bold text-foreground">
            {users.length === 0
              ? "No users registered yet"
              : "No users found"}
          </h3>

          <p className="mt-2 text-sm text-muted-foreground">
            {users.length === 0
              ? "Registered users will appear here."
              : `No user matches "${search}". Try another name, email or phone number.`}
          </p>

          {search && (

            <button
              type="button"
              onClick={() => setSearch("")}
              className="mt-4 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
            >
              Clear Search
            </button>

          )}

        </div>

      )}

    </div>
  );
}
