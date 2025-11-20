"use client";

import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import { apiClient } from "@/lib/api-client";
import { useAuth } from "@/lib/auth-context";
import { DataTable } from "@/components/data-table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Plus, Pencil, Trash2, Shield } from "lucide-react";
import { toast } from "sonner";
import { ColumnDef } from "@tanstack/react-table";
import type { AdminUser } from "@/lib/types";

export default function AdminUsersPage() {
  const t = useTranslations("admins");
  const tCommon = useTranslations("common");
  const { user: currentUser } = useAuth();
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<AdminUser | null>(null);
  const [formData, setFormData] = useState({
    email: "",
    name: "",
    password: "",
    role: "admin",
  });

  const queryClient = useQueryClient();

  // Only super_admin can access this page
  if (currentUser?.role !== "super_admin") {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] text-center">
        <Shield className="h-12 w-12 text-muted-foreground mb-4" />
        <h3 className="text-lg font-semibold">{t("accessDenied")}</h3>
        <p className="text-muted-foreground">
          {t("accessDeniedMessage")}
        </p>
      </div>
    );
  }

  const { data: admins, isLoading } = useQuery({
    queryKey: ["admin-users"],
    queryFn: () => apiClient.listAdminUsers(),
  });

  const createMutation = useMutation({
    mutationFn: (data: {
      email: string;
      name: string;
      password: string;
      role: string;
    }) => apiClient.createAdminUser(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-users"] });
      toast.success(t("createSuccess"));
      setIsCreateOpen(false);
      setFormData({ email: "", name: "", password: "", role: "admin" });
    },
    onError: (error) => {
      toast.error(error instanceof Error ? error.message : t("createFailed"));
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: string;
      data: { name?: string; email?: string; role?: string };
    }) => apiClient.updateAdminUser(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-users"] });
      toast.success(t("updateSuccess"));
      setEditingItem(null);
      setFormData({ email: "", name: "", password: "", role: "admin" });
    },
    onError: (error) => {
      toast.error(error instanceof Error ? error.message : t("updateFailed"));
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => apiClient.deleteAdminUser(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-users"] });
      toast.success(t("deleteSuccess"));
    },
    onError: (error) => {
      toast.error(error instanceof Error ? error.message : t("deleteFailed"));
    },
  });

  const handleCreate = () => {
    if (!formData.email || !formData.name || !formData.password) {
      toast.error(t("fillAllFields"));
      return;
    }
    if (formData.password.length < 8) {
      toast.error(t("passwordMinLength"));
      return;
    }
    createMutation.mutate(formData);
  };

  const handleUpdate = () => {
    if (!editingItem || !formData.name || !formData.email) {
      toast.error(t("fillAllFields"));
      return;
    }
    updateMutation.mutate({
      id: editingItem.id,
      data: {
        name: formData.name,
        email: formData.email,
        role: formData.role,
      },
    });
  };

  const handleEdit = (item: AdminUser) => {
    setEditingItem(item);
    setFormData({
      email: item.email,
      name: item.name,
      password: "",
      role: item.role,
    });
  };

  const handleDelete = (id: string) => {
    if (id === currentUser.id) {
      toast.error(t("cannotDeleteSelf"));
      return;
    }
    if (confirm(t("deleteConfirm"))) {
      deleteMutation.mutate(id);
    }
  };

  const getRoleBadgeVariant = (role: string) => {
    switch (role) {
      case "super_admin":
        return "default";
      case "admin":
        return "secondary";
      case "viewer":
        return "outline";
      default:
        return "secondary";
    }
  };

  const columns: ColumnDef<AdminUser>[] = [
    {
      accessorKey: "name",
      header: t("name"),
    },
    {
      accessorKey: "email",
      header: t("email"),
    },
    {
      accessorKey: "role",
      header: t("role"),
      cell: ({ row }) => (
        <Badge variant={getRoleBadgeVariant(row.original.role)}>
          {row.original.role.replace("_", " ")}
        </Badge>
      ),
    },
    {
      accessorKey: "createdAt",
      header: t("created"),
      cell: ({ row }) =>
        new Date(row.original.createdAt).toLocaleDateString(),
    },
    {
      id: "actions",
      header: tCommon("actions"),
      cell: ({ row }) => (
        <div className="flex gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => handleEdit(row.original)}
          >
            <Pencil className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => handleDelete(row.original.id)}
            disabled={row.original.id === currentUser.id}
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">{t("adminUsers")}</h1>
          <p className="text-muted-foreground">
            {t("description")}
          </p>
        </div>
        <Button onClick={() => setIsCreateOpen(true)}>
          <Plus className="mr-2 h-4 w-4" />
          {t("addAdminUser")}
        </Button>
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"></div>
        </div>
      ) : (
        <DataTable
          columns={columns}
          data={admins || []}
          searchKey="name"
          searchPlaceholder={t("searchPlaceholder")}
        />
      )}

      <Dialog
        open={isCreateOpen || editingItem !== null}
        onOpenChange={(open) => {
          if (!open) {
            setIsCreateOpen(false);
            setEditingItem(null);
            setFormData({ email: "", name: "", password: "", role: "admin" });
          }
        }}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {editingItem ? t("editAdminUser") : t("createAdminUser")}
            </DialogTitle>
            <DialogDescription>
              {editingItem
                ? t("updateDescription")
                : t("createDescription")}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">{t("emailLabel")}</Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, email: e.target.value }))
                }
                placeholder={t("emailPlaceholder")}
                disabled={!!editingItem}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="name">{t("nameLabel")}</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, name: e.target.value }))
                }
                placeholder={t("namePlaceholder")}
              />
            </div>
            {!editingItem && (
              <div className="space-y-2">
                <Label htmlFor="password">{t("passwordLabel")}</Label>
                <Input
                  id="password"
                  type="password"
                  value={formData.password}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      password: e.target.value,
                    }))
                  }
                  placeholder={t("passwordPlaceholder")}
                />
              </div>
            )}
            <div className="space-y-2">
              <Label htmlFor="role">{t("roleLabel")}</Label>
              <Select
                value={formData.role}
                onValueChange={(value) =>
                  setFormData((prev) => ({ ...prev, role: value }))
                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="super_admin">{t("superAdmin")}</SelectItem>
                  <SelectItem value="admin">{t("admin")}</SelectItem>
                  <SelectItem value="viewer">{t("viewer")}</SelectItem>
                </SelectContent>
              </Select>
              <p className="text-xs text-muted-foreground">
                {formData.role === "super_admin" && t("roleSuperAdminDesc")}
                {formData.role === "admin" && t("roleAdminDesc")}
                {formData.role === "viewer" && t("roleViewerDesc")}
              </p>
            </div>
          </div>

          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => {
                setIsCreateOpen(false);
                setEditingItem(null);
                setFormData({ email: "", name: "", password: "", role: "admin" });
              }}
            >
              {tCommon("cancel")}
            </Button>
            <Button
              onClick={editingItem ? handleUpdate : handleCreate}
              disabled={createMutation.isPending || updateMutation.isPending}
            >
              {editingItem ? tCommon("edit") : tCommon("create")}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

