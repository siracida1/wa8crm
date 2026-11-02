// ============================================================
// GET /auth/callback
//
// Landing point of the links Supabase emails (password recovery, email
// confirmation). It turns the one-time `code` (PKCE) or `token_hash` into a
// session cookie and then sends the user to `next` — for password recovery
// that is /reset-password, where they choose the new password.
// ============================================================

import { NextResponse, type NextRequest } from "next/server";
import type { EmailOtpType } from "@supabase/supabase-js";

import { createClient } from "@/lib/supabase/server";

// Only same-site relative paths: never redirect off-site from a query param.
function safeNext(raw: string | null): string {
  if (!raw || !raw.startsWith("/") || raw.startsWith("//") || raw.includes("\\")) {
    return "/dashboard";
  }
  return raw;
}

// Relative Location: behind the reverse proxy request.url may carry an
// internal host/scheme, so never build an absolute URL from it.
function go(path: string): NextResponse {
  return new NextResponse(null, { status: 302, headers: { Location: path } });
}

export async function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams;
  const next = safeNext(params.get("next"));
  const code = params.get("code");
  const tokenHash = params.get("token_hash");
  const type = params.get("type");

  const supabase = await createClient();
  let failed = false;

  if (code) {
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    failed = !!error;
  } else if (tokenHash && type) {
    const { error } = await supabase.auth.verifyOtp({
      type: type as EmailOtpType,
      token_hash: tokenHash,
    });
    failed = !!error;
  } else {
    failed = true;
  }

  return failed ? go("/forgot-password?error=link") : go(next);
}
