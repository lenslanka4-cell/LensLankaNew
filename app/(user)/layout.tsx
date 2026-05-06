import UserSidebar from "@/components/layout/UserSidebar";

export default function UserLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-background text-on-background font-body-md">
      <UserSidebar />
      <main className="flex-1 md:ml-64 px-margin-mobile md:px-gutter max-w-container-max mx-auto pb-20 w-full">
        {children}
      </main>
    </div>
  );
}
