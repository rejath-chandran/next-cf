import NextAuth from "next-auth";
import { NextAuthResult } from "next-auth";
import { D1Adapter } from "@auth/d1-adapter";
import Resend from "next-auth/providers/resend";
import { getCloudflareContext } from "@opennextjs/cloudflare";
import Google from "next-auth/providers/google"
const authResult = async (): Promise<NextAuthResult> => {
  return NextAuth({
    providers: [
    Google({
      clientId: (await getCloudflareContext({async: true})).env.GOOGLE_CLIENT_ID,
      clientSecret: (await getCloudflareContext({async: true})).env.GOOGLE_CLIENT_SECRET,
    }),
    //   Resend({
    //     apiKey: (await getCloudflareContext({async: true})).env.AUTH_RESEND_KEY,
    //     from: (await getCloudflareContext({async: true})).env.AUTH_EMAIL_FROM,
    //   }),
    ],
    adapter: D1Adapter((await getCloudflareContext({async: true})).env.DB),
  });
};

export const { handlers, signIn, signOut, auth } = await authResult();