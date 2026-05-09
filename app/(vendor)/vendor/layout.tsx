import VendorSidebar from "@/components/layout/VendorSidebar";

export default function VendorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-background text-on-background font-body-md flex">
      <VendorSidebar />
      <div className="flex-1 md:pl-64 flex flex-col w-full min-w-0">
        <main className="flex-1 px-margin-mobile md:px-gutter max-w-container-max mx-auto w-full pb-20">
          {children}
        </main>
      </div>
    </div>
  );
}
