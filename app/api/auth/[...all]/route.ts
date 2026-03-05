import { auth } from "@/lib/auth";
import { toNextJsHandler } from "better-auth/next-js";
import { NextRequest, NextResponse } from "next/server";
import arcject from "@/lib/arcjet";
import arcjet, { shield } from "@/lib/arcjet";
const betterAuthHandlers = toNextJsHandler(auth.handler);

const ajProjectedPost = async (req: NextRequest) => {
   const { email } = await req.clone().json();

   const decision = await arcjet.protect(req, { fingerprint: email })
   if (decision.isDenied()) {
      if (decision.reason.isEmail()) {
         return NextResponse.json(
            {
               message: "Please provide a valid email address",
               reason: decision.reason,
            },
            { status: 400 },
         );
      } else {
         return NextResponse.json({
            message: "Forbidden",
         }, { status: 403 })
      }
   } else {
      return betterAuthHandlers.POST(req)
   }
}

export { ajProjectedPost as POST }
export const { GET } = betterAuthHandlers;