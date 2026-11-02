"use client";

import { usePathname } from "next/navigation";
import { Menu, PanelLeft } from "lucide-react";
import { useTranslations } from "next-intl";

const pageTitles: Record<string, string> = {
  "/dashboard": "dashboard",
  "/inbox": "inbox",
  "/notifications": "notifications",
  "/contacts": "contacts",
  "/pipelines": "pipelines",
  "/broadcasts": "broadcasts",
  "/email/inbox": "emailInbox",
  "/email": "emailAccounts",
  "/email/templates": "emailTemplates",
  "/email/lists": "emailLists",
  "/email/campaigns": "emailCampaigns",
  "/email/sequences": "emailSequences",
  "/email/deliverability": "emailDeliverability",
  "/automations": "automations",
  "/settings": "settings",
};

function getPageTitleKey(pathname: string): string {
  if (pageTitles[pathname]) return pageTitles[pathname];
  const match = Object.entries(pageTitles).find(([path]) =>
    pathname.startsWith(path),
  );
  return match ? match[1] : "dashboard";
}

interface HeaderProps {
  /** Wired to the shell's drawer state. Used only on mobile — the
   *  hamburger button is hidden on lg+. */
  onOpenSidebar?: () => void;
  /** Desktop (lg+) show/hide of the whole sidebar. */
  onToggleSidebar?: () => void;
}

// Slim top bar: only the sidebar toggle and the page title. The user menu,
// theme toggle and platform links all live in the sidebar now.
export function Header({ onOpenSidebar, onToggleSidebar }: HeaderProps) {
  const t = useTranslations("Header");
  const pathname = usePathname();
  const titleKey = getPageTitleKey(pathname);

  return (
    <header className="flex h-11 shrink-0 items-center gap-2 border-b border-border bg-background px-3 lg:px-4">
      {/* Hamburger — mobile only. */}
      <button
        type="button"
        onClick={onOpenSidebar}
        aria-label={t("openMenu")}
        className="flex h-9 w-9 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground lg:hidden"
      >
        <Menu className="h-5 w-5" />
      </button>
      {/* Show/hide the sidebar — desktop only. */}
      <button
        type="button"
        onClick={onToggleSidebar}
        aria-label={t("toggleSidebar")}
        title={t("toggleSidebar")}
        className="hidden h-8 w-8 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground lg:flex"
      >
        <PanelLeft className="h-5 w-5" />
      </button>
      <h1 className="truncate text-base font-semibold text-foreground">
        {t(titleKey as string)}
      </h1>
    </header>
  );
}
