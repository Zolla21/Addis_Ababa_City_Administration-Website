
export default async function UsersLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // The dashboard layout enforces authentication. The /api/users handlers
  // enforce Super Admin access before returning or changing user data.
  return <>{children}</>;
}

