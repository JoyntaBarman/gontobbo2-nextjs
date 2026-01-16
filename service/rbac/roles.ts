// lib/rbac/roles.ts
import {Permission} from "@/service/rbac/permissions";
import {PermissionType, UserRole} from "@/types/next-auth";

export enum userRole {
    SUPER_ADMIN = 'super_admin',
    ADMIN = 'admin',
    ORGANIZATION_ADMIN = 'organization_admin',
    ORGANIZATION_MEMBER = 'organization_member',
    WRITER = 'writer',
    User = 'user'
}

export const userIds = {
    super_admin: 1,
    admin: 2,
    organization_admin: 3,
    organization_member: 4,
    writer: 5,
    user: 6
}

export const roleArray = Object.values(userRole);

export const rolePermissions: Record<UserRole, PermissionType[]> = {
    [userRole.SUPER_ADMIN]: [
        // Admins get all permissions
        ...Object.values(Permission)
    ],

    [userRole.ADMIN]: [
        Permission.READ_USER,
        Permission.CREATE_USER,
        Permission.UPDATE_USER,
        Permission.DELETE_USER
    ],
    [userRole.ORGANIZATION_ADMIN]: [
    ],
    [userRole.ORGANIZATION_MEMBER]: [
    ],
    [userRole.WRITER]: [
    ],
    [userRole.User]: [
        Permission.READ_USER,
    ]
};