"use client";

import { useQuery } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import { apiClient } from "@/lib/api-client";
import { DataTable } from "@/components/data-table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Eye } from "lucide-react";
import { ColumnDef } from "@tanstack/react-table";
import type { User } from "@/lib/types";
import { useRouter } from "next/navigation";

export default function UsersPage() {
  const t = useTranslations("users");
  const router = useRouter();

  const { data: users, isLoading } = useQuery({
    queryKey: ["users"],
    queryFn: () => apiClient.listUsers(),
  });

  const columns: ColumnDef<User>[] = [
    {
      accessorKey: "name",
      header: t("name"),
      cell: ({ row }) => row.original.name || "—",
    },
    {
      accessorKey: "id",
      header: "ID",
      cell: ({ row }) => <code className="text-xs">{row.original.id}</code>,
    },
    {
      accessorKey: "createdAt",
      header: "Joined",
      cell: ({ row }) => new Date(row.original.createdAt).toLocaleDateString(),
    },
    {
      id: "actions",
      header: t("actions", { ns: "common" }),
      cell: ({ row }) => (
        <Button
          variant="ghost"
          size="sm"
          onClick={() => router.push(`/customers/users/${row.original.id}`)}
        >
          <Eye className="mr-2 h-4 w-4" />
          {t("view")}
        </Button>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">{t("title")}</h1>
          <p className="text-muted-foreground">
            {t("description")}
          </p>
        </div>
        {users && (
          <Badge variant="secondary" className="text-lg px-4 py-2">
            {t("totalUsersCount", { count: users.length })}
          </Badge>
        )}
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"></div>
        </div>
      ) : (
        <DataTable
          columns={columns}
          data={users || []}
          searchKey="name"
          searchPlaceholder={t("searchPlaceholder")}
        />
      )}
    </div>
  );
}

