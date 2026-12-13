import { prisma } from "@/lib/prisma";

import { Users, ShieldCheck, UserCheck, UserX } from "lucide-react";

import AdminUsersSearch from "@/components/admin/AdminUsersSearch";

export default async function AdminUsersPage() {
  // FETCH USERS

  const users = await prisma.user.findMany({
    orderBy: {
      createdAt: "desc",
    },

    select: {
      id: true,
      fullName: true,
      email: true,
      phone: true,
      role: true,
      status: true,
      walletBalance: true,
      createdAt: true,
    },
  });

  // STATISTICS

  const totalUsers = users.length;

  const admins = users.filter((user) => user.role === "ADMIN").length;

  const activeUsers = users.filter((user) => user.status === "ACTIVE").length;

  const suspendedUsers = users.filter(
    (user) => user.status === "SUSPENDED",
  ).length;

  return (
    <div className="min-h-full space-y-8 bg-background text-foreground transition-colors">
      {/* =====================================================
          HEADER
      ===================================================== */}

      <div className="pl-14 lg:pl-0">
        <p className="text-sm font-semibold text-indigo-600 dark:text-indigo-400">
          Administration
        </p>

        <h1 className="mt-1 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Users
        </h1>

        <p className="mt-2 text-sm text-muted-foreground sm:text-base">
          Manage Brainfriend Global Tech user accounts.
        </p>
      </div>

      {/* =====================================================
          STATISTICS
      ===================================================== */}

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {/* TOTAL USERS */}

        <div className="rounded-2xl border border-border bg-card p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md sm:p-6">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-muted-foreground">
                Total Users
              </p>

              <p className="mt-2 text-2xl font-bold text-foreground sm:text-3xl">
                {totalUsers.toLocaleString()}
              </p>
            </div>

            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-indigo-100 dark:bg-indigo-500/15">
              <Users className="h-6 w-6 text-indigo-600 dark:text-indigo-400" />
            </div>
          </div>
        </div>

        {/* ADMINISTRATORS */}

        <div className="rounded-2xl border border-border bg-card p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md sm:p-6">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-muted-foreground">
                Administrators
              </p>

              <p className="mt-2 text-2xl font-bold text-foreground sm:text-3xl">
                {admins.toLocaleString()}
              </p>
            </div>

            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-purple-100 dark:bg-purple-500/15">
              <ShieldCheck className="h-6 w-6 text-purple-600 dark:text-purple-400" />
            </div>
          </div>
        </div>

        {/* ACTIVE USERS */}

        <div className="rounded-2xl border border-border bg-card p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md sm:p-6">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-muted-foreground">
                Active Users
              </p>

              <p className="mt-2 text-2xl font-bold text-foreground sm:text-3xl">
                {activeUsers.toLocaleString()}
              </p>
            </div>

            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-green-100 dark:bg-green-500/15">
              <UserCheck className="h-6 w-6 text-green-600 dark:text-green-400" />
            </div>
          </div>
        </div>

        {/* SUSPENDED USERS */}

        <div className="rounded-2xl border border-border bg-card p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md sm:p-6">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-muted-foreground">
                Suspended
              </p>

              <p className="mt-2 text-2xl font-bold text-foreground sm:text-3xl">
                {suspendedUsers.toLocaleString()}
              </p>
            </div>

            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-red-100 dark:bg-red-500/15">
              <UserX className="h-6 w-6 text-red-600 dark:text-red-400" />
            </div>
          </div>
        </div>
      </div>

      {/* =====================================================
          USERS MANAGEMENT AND SEARCH
      ===================================================== */}

      <div className="overflow-hidden rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-6">
        {/* TABLE HEADER */}

        <div className="mb-6 flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-100 dark:bg-indigo-500/15">
            <Users className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
          </div>

          <div className="min-w-0">
            <h2 className="font-bold text-foreground">All Users</h2>

            <p className="mt-0.5 text-xs text-muted-foreground">
              {totalUsers.toLocaleString()} registered user
              {totalUsers === 1 ? "" : "s"}
            </p>
          </div>
        </div>

        {/* SEARCHABLE USERS */}

        <AdminUsersSearch
          users={users.map((user) => ({
            id: user.id,
            fullName: user.fullName,
            email: user.email,
            phone: user.phone,
            role: user.role,
            status: user.status,
            walletBalance: Number(user.walletBalance),
          }))}
        />
      </div>
    </div>
  );
}
