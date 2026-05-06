import UserSidebar from "@/components/layout/UserSidebar";

export default function UserLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-background text-on-background font-body-md flex">
      <UserSidebar />
      <div className="flex-1 md:pl-64 flex flex-col w-full min-w-0">
        <main className="flex-1 px-margin-mobile md:px-gutter max-w-container-max mx-auto w-full pb-20">
          {children}
        </main>
      </div>
    </div>
  );
}
