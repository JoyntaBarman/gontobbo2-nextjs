import NextAuth from "next-auth";
import {userRole} from "@/service/rbac/roles";

declare module "next-auth" {
    interface User {
        role: string;
        isBlocked: boolean;
    }

    interface Session {
        user: {
            role: string;
            isBlocked: boolean;
        } & Session["user"];
    }
}

declare module "next-auth/jwt" {
    interface JWT {
        role: string;
        isBlocked: boolean;
    }
}

export type UserRole = userRole[keyof typeof userRole];
export type PermissionType = Permission[keyof typeof Permission];
