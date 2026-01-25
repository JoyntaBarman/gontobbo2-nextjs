import {rolePermissions} from "@/service/rbac/roles";
import {PermissionType, UserRole} from "@/types/next-auth";
import {NextRequest} from "next/server";

export const isActionPermitted = (role: UserRole, action: PermissionType) => {
    return rolePermissions[role]?.includes(action) ?? false
}

export const isOriginAllowed = (req: NextRequest) => {
    // const
    // return rolePermissions[role]?.includes(origin) ?? false
}