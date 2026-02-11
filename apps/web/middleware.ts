// import { NextResponse } from "next/server";
// import type { NextRequest } from "next/server";

// export function middleware(req: NextRequest) {
//   const host = req.headers.get("host") || "";

//   let brand = "magikpro";

//   if (host.includes("nutrinative")) {
//     brand = "nutrinative";
//   }

//   const headers = new Headers(req.headers);
//   headers.set("x-brand", brand);

//   return NextResponse.next({
//     request: { headers }
//   });
// }

// export const config = {
//   matcher: ["/((?!_next|favicon.ico).*)"]
// };

import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(req: NextRequest) {
  const host = req.headers.get("host") || "";

  let brand = "magikpro";

  if (host.includes("nutrinative")) brand = "nutrinative";

  const requestHeaders = new Headers(req.headers);
  requestHeaders.set("x-brand", brand);

  return NextResponse.next({
    request: {
      headers: requestHeaders,
    },
  });
}
