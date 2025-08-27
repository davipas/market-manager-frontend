import {Sidebar} from "@/components";
import {redirect} from "next/navigation";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // const session = await auth();
  // if (!session?.user) {
  //   redirect("/login");
  // }
  return (
    <main className="min-h-screen">
      <Sidebar />
      <div className="ml-[60px] sm:ml-[240px] transform  transition-all duration-200 ease-in-out p-3 sm:p-10">
        {children}
      </div>
    </main>
  );
}
