import { compare } from "bcryptjs";
import NextAuth from "next-auth";
export { AuthError } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { loginSchema, type Role } from "@atlas/domain";
import { loadRootEnv, prisma } from "@atlas/database";
import type { SessionUser } from "./types";
export type { SessionUser } from "./types";

loadRootEnv();


declare module "next-auth" {
  // Declaration merging with next-auth requires interface syntax (constitution Article I.1 exception).
  // eslint-disable-next-line @typescript-eslint/consistent-type-definitions
  interface Session {
    user: {
      id: string;
      role: Role;
      name?: string | null;
      email?: string | null;
      image?: string | null;
    };
  }

  // eslint-disable-next-line @typescript-eslint/consistent-type-definitions
  interface User {
    role?: Role;
  }
}


export const { handlers, auth, signIn, signOut } = NextAuth({
  trustHost: true,
  secret: process.env.AUTH_SECRET,
  session: { strategy: "jwt", maxAge: 60 * 60 * 12 },
  pages: { signIn: "/login" },
  providers: [
    Credentials({
      name: "Atlas account",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" }
      },
      authorize: async (raw) => {
        const parsed = loginSchema.safeParse(raw);
        if (!parsed.success) return null;
        const user = await prisma.user.findUnique({ where: { email: parsed.data.email.toLowerCase() } });
        if (!user || !user.active) return null;
        const matches = await compare(parsed.data.password, user.passwordHash);
        if (!matches) return null;
        return { id: user.id, email: user.email, name: user.name, role: user.role as Role };
      }
    })
  ],
  callbacks: {
    jwt: ({ token, user }) => {
      if (user) {
        token.id = user.id;
        token.role = user.role;
      }
      return token;
    },
    session: ({ session, token }) => {
      const tokenId = token.id;
      const tokenRole = token.role;
      if (typeof tokenId === "string" && (tokenRole === "ADMIN" || tokenRole === "EDITOR" || tokenRole === "VIEWER")) {
        session.user.id = tokenId;
        session.user.role = tokenRole;
      }
      return session;
    }
  }
});

export const getSessionUser = async (): Promise<SessionUser | null> => {
  const session = await auth();
  const user = session?.user;
  if (!user?.id || !user.role || !user.email) return null;
  return { id: user.id, email: user.email, name: user.name ?? user.email, role: user.role };
};

export const canAccessStudio = (user: SessionUser | null): boolean =>
  user !== null && (user.role === "ADMIN" || user.role === "EDITOR");

export const canAccessAdmin = (user: SessionUser | null): boolean => user !== null && user.role === "ADMIN";
