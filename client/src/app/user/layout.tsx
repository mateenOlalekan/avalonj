import Sidebar from "@/app/components/user/Sidebar"
export default function UserDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar/>
      <main className="flex-1 overflow-y-auto no-scrollbar p-6 pt-16 md:pt-6">
        {children}
      </main>
    </div>
  );
}