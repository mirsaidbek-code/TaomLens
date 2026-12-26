import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

const OCHIQ_YOLLAR = ["/kirish", "/auth/callback", "/maxfiylik"];

export async function proxy(request: NextRequest) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  const path = request.nextUrl.pathname;
  const ochiq = OCHIQ_YOLLAR.some((p) => path.startsWith(p));

  // Supabase kalitlari hali kiritilmagan bo'lsa ham bosh sahifa /kirish ga yo'naltirsin
  if (!url || !anon) {
    if (!ochiq && !path.startsWith("/api")) {
      const kirishUrl = request.nextUrl.clone();
      kirishUrl.pathname = "/kirish";
      return NextResponse.redirect(kirishUrl);
    }
    return NextResponse.next();
  }

  let response = NextResponse.next({ request });

  const supabase = createServerClient(url, anon, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) =>
          request.cookies.set(name, value),
        );
        response = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) =>
          response.cookies.set(name, value, options),
        );
      },
    },
  });

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user && !ochiq && !path.startsWith("/api")) {
    const kirishUrl = request.nextUrl.clone();
    kirishUrl.pathname = "/kirish";
    return NextResponse.redirect(kirishUrl);
  }

  if (user && path.startsWith("/kirish")) {
    const boshUrl = request.nextUrl.clone();
    boshUrl.pathname = "/";
    return NextResponse.redirect(boshUrl);
  }

  return response;
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|sw\\.js|manifest\\.webmanifest|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
