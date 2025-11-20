"use client";

import { useQuery } from "@tanstack/react-query";
import { apiClient } from "@/lib/api-client";
import { DataTable } from "@/components/data-table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Eye } from "lucide-react";
import { ColumnDef } from "@tanstack/react-table";
import type { User } from "@/lib/types";
import { useRouter } from "next/navigation";

export default function UsersPage() {
  const router = useRouter();

  const { data: users, isLoading } = useQuery({
    queryKey: ["users"],
    queryFn: () => apiClient.listUsers(),
  });

  const columns: ColumnDef<User>[] = [
    {
      accessorKey: "name",
      header: "Name",
      cell: ({ row }) => row.original.name || "—",
    },
    {
      accessorKey: "lineId",
      header: "LINE ID",
      cell: ({ row }) => (
        <code className="text-xs">{row.original.lineId}</code>
      ),
    },
    {
      accessorKey: "phoneNumber",
      header: "Phone",
      cell: ({ row }) => row.original.phoneNumber || "—",
    },
    {
      accessorKey: "accountManager",
      header: "Account Manager",
      cell: ({ row }) => row.original.accountManager || "—",
    },
    {
      accessorKey: "createdAt",
      header: "Joined",
      cell: ({ row }) =>
        new Date(row.original.createdAt).toLocaleDateString(),
    },
    {
      id: "actions",
      header: "Actions",
      cell: ({ row }) => (
        <Button
          variant="ghost"
          size="sm"
          onClick={() =>
            router.push(`/customers/users/${row.original.lineId}`)
          }
        >
          <Eye className="mr-2 h-4 w-4" />
          View
        </Button>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Users</h1>
          <p className="text-muted-foreground">
            Manage your LINE bot users
          </p>
        </div>
        {users && (
          <Badge variant="secondary" className="text-lg px-4 py-2">
            {users.length} Total Users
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
          searchPlaceholder="Search users by name..."
        />
      )}
    </div>
  );
}

