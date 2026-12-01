export type UserRole =
  | "SUPER_ADMIN"
  | "PROJECT_MANAGER"
  | "CONTENT_MANAGER"
  | "SERVICE_OFFICER";

export type Permission =
  | "users"
  | "services"
  | "service-requests"
  | "projects"
  | "news"
  | "reports"
  | "settings"
  | "contact-messages";

const rolePermissions: Record<UserRole, Permission[]> = {
  SUPER_ADMIN: [
    "users",
    "services",
    "service-requests",
    "projects",
    "news",
    "reports",
    "settings",
    "contact-messages",
  ],

  PROJECT_MANAGER: [
    "projects",
    "contact-messages",
    "reports",
  ],

  CONTENT_MANAGER: [
    "news",
    "reports",
    "contact-messages",
  ],

  SERVICE_OFFICER: [
    "services",
    "service-requests",
    "reports",
    "contact-messages",
  ],
};

export function hasPermission(
  role: string,
  permission: Permission
): boolean {
  if (
    !Object.prototype.hasOwnProperty.call(
      rolePermissions,
      role
    )
  ) {
    return false;
  }

  return rolePermissions[
    role as UserRole
  ].includes(permission);
}

export function getRolePermissions(
  role: string
): Permission[] {
  if (
    !Object.prototype.hasOwnProperty.call(
      rolePermissions,
      role
    )
  ) {
    return [];
  }

  return rolePermissions[
    role as UserRole
  ];
}