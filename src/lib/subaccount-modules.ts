// Subaccounts (accounts with a parent agency) only get three modules:
// email inbox, email marketing and pipelines. Contacts stay reachable
// because pipeline deals and email lists are built on them.
export const SUBACCOUNT_HOME = "/email/inbox";

const SUBACCOUNT_ALLOWED_PREFIXES = [
  "/email",
  "/pipelines",
  "/contacts",
  "/settings",
];

export function isSubaccountPathAllowed(pathname: string): boolean {
  return SUBACCOUNT_ALLOWED_PREFIXES.some(
    (p) => pathname === p || pathname.startsWith(`${p}/`),
  );
}
