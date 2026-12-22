export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // La protection d'accès se fait dans app/admin/page.tsx et dans les routes API.
  // Ce layout s'applique aussi à /admin/login : il ne doit pas rediriger.
  return <div className="min-h-screen bg-nuit-950">{children}</div>;
}
