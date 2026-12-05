import { NextResponse, type NextRequest } from "next/server";
import { createServerClient } from "@supabase/ssr";
import { ADMIN_USER_ID } from "@/lib/admin-id";

export async function middleware(request: NextRequest) {
  let response = NextResponse.next({ request });

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !key) {
    return response;
  }

  const supabase = createServerClient(url, key, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) => {
          request.cookies.set(name, value);
        });
        response = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) => {
          response.cookies.set(name, value, options);
        });
      },
    },
  });

  let userId: string | null = null;
  let staleSession = false;

  try {
    const {
      data: { user },
      error,
    } = await supabase.auth.getUser();
    userId = user?.id ?? null;
    if (error) staleSession = true;
  } catch {
    // A revoked/expired refresh token makes getUser throw. Treat it as a
    // signed-out visitor and drop the dead cookies so login starts clean.
    staleSession = true;
  }

  const withClearedSession = (target: NextResponse) => {
    if (!staleSession) return target;
    for (const { name } of request.cookies.getAll()) {
      if (name.startsWith("sb-") && name.includes("auth-token")) {
        target.cookies.delete(name);
      }
    }
    return target;
  };

  const isLogin = request.nextUrl.pathname === "/admin/login";

  if (!userId && !isLogin) {
    const loginUrl = request.nextUrl.clone();
    loginUrl.pathname = "/admin/login";
    loginUrl.search = "";
    loginUrl.searchParams.set("next", request.nextUrl.pathname);
    return withClearedSession(NextResponse.redirect(loginUrl));
  }

  if (userId && userId !== ADMIN_USER_ID) {
    if (isLogin) return withClearedSession(response);
    const loginUrl = request.nextUrl.clone();
    loginUrl.pathname = "/admin/login";
    loginUrl.search = "";
    loginUrl.searchParams.set("forbidden", "1");
    return withClearedSession(NextResponse.redirect(loginUrl));
  }

  if (userId === ADMIN_USER_ID && isLogin) {
    const adminUrl = request.nextUrl.clone();
    adminUrl.pathname = "/admin";
    adminUrl.search = "";
    return withClearedSession(NextResponse.redirect(adminUrl));
  }

  return withClearedSession(response);
}

export const config = {
  matcher: ["/admin/:path*"],
};
