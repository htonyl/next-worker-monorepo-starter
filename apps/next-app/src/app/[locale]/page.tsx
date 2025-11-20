"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth-context";
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';
import {
  LayoutDashboard,
  Users,
  Settings,
  LogIn,
  ArrowRight,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function Home() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const t = useTranslations();

  // Auto-redirect authenticated users to dashboard
  useEffect(() => {
    if (!loading && user) {
      router.push("/dashboard");
    }
  }, [user, loading, router]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-black">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white"></div>
      </div>
    );
  }

  const sections = [
    {
      title: t("nav.dashboard"),
      description: t("dashboard.overview"),
      icon: LayoutDashboard,
      links: [
        {
          name: t("nav.dashboard"),
          href: "/dashboard",
          description: t("dashboard.statistics"),
        },
      ],
    },
    {
      title: t("nav.customers"),
      description: t("users.title"),
      icon: Users,
      links: [
        {
          name: t("nav.users"),
          href: "/customers/users",
          description: t("users.totalUsers"),
        },
      ],
    },
    {
      title: t("nav.settings"),
      description: t("admins.title"),
      icon: Settings,
      links: [
        {
          name: t("nav.admins"),
          href: "/settings/admins",
          description: t("admins.title"),
        },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-black">
      <div className="container mx-auto px-4 py-16 max-w-6xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold tracking-tight mb-4 text-white">
            {t("dashboard.title")}
          </h1>
          <p className="text-lg text-gray-400 mb-8">
            {t("dashboard.welcomeMessage")}
          </p>
          {!user && (
            <Link
              href="/login"
              className="inline-flex items-center justify-center rounded-md bg-white text-black px-6 py-3 text-sm font-medium shadow transition-colors hover:bg-gray-200"
            >
              <LogIn className="mr-2 h-4 w-4" />
              {t("auth.login")}
            </Link>
          )}
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {sections.map((section) => {
            const Icon = section.icon;
            return (
              <Card
                key={section.title}
                className="bg-zinc-900 border-zinc-800 hover:border-zinc-700 hover:shadow-lg hover:shadow-zinc-900/50 transition-all"
              >
                <CardHeader>
                  <div className="flex items-center gap-2 mb-2">
                    <Icon className="h-5 w-5 text-white" />
                    <CardTitle className="text-white">
                      {section.title}
                    </CardTitle>
                  </div>
                  <CardDescription className="text-gray-400">
                    {section.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {section.links.map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        className="flex items-center justify-between p-3 rounded-md hover:bg-zinc-800 transition-colors group"
                      >
                        <div>
                          <div className="font-medium text-sm text-white">
                            {link.name}
                          </div>
                          <div className="text-xs text-gray-400">
                            {link.description}
                          </div>
                        </div>
                        <ArrowRight className="h-4 w-4 text-gray-400 group-hover:text-white group-hover:translate-x-1 transition-all" />
                      </Link>
                    ))}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="mt-12 p-6 bg-zinc-900 rounded-lg border border-zinc-800">
          <h3 className="font-semibold mb-2 flex items-center gap-2 text-white">
            <Settings className="h-4 w-4" />
            Quick Start
          </h3>
          <ul className="text-sm text-gray-300 space-y-1 ml-6 list-disc">
            <li>
              First time? Run the setup script to create your super admin
              account
            </li>
            <li>Login with your credentials to access the full dashboard</li>
            <li>Monitor analytics and user activity</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

