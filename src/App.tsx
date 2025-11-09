import { useEffect, useState } from "react";
import logo from "../public/logo.svg";
import { Button } from "@/components/ui/button";
import "./App.css";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
} from "@/components/ui/sidebar";
import {
  Settings,
  LayoutDashboard,
  BanknoteArrowDown,
  BanknoteArrowUp,
  Users,
  ShieldCheck,
  ListRestart,
  File,
  Cpu,
  ChevronDown,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import axiosClient from "./api/axiosClient";

const items = [
  {
    title: "Dashboard",
    url: "#dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Deposit",
    url: "#deposit",
    icon: BanknoteArrowUp,
  },
  {
    title: "Withdraw",
    url: "#withdraw",
    icon: BanknoteArrowDown,
  },
  {
    title: "Member",
    url: "#member",
    icon: Users,
  },
  {
    title: "Verification (KYC)",
    url: "#verif",
    icon: ShieldCheck,
  },
  {
    title: "Reset 2FA Request",
    url: "#reset",
    icon: ListRestart,
  },
  {
    title: "Daily Report",
    url: "#Daily",
    icon: File,
  },
  {
    title: "Setting",
    url: "#seting",
    icon: Settings,
  },
];

const chartData = [
  { name: "Jan", value: 65 },
  { name: "Feb", value: 15 },
  { name: "Mar", value: 30 },
  { name: "Apr", value: 45 },
  { name: "May", value: 80 },
  { name: "Jun", value: 35 },
  { name: "Jul", value: 55 },
  { name: "Aug", value: 25 },
  { name: "Sep", value: 40 },
  { name: "Oct", value: 60 },
  { name: "Nov", value: 20 },
  { name: "Dec", value: 50 },
];

const months = [
  "Januari",
  "Februari",
  "Maret",
  "April",
  "Mei",
  "Juni",
  "Juli",
  "Agustus",
  "September",
  "Oktober",
  "November",
  "Desember",
];

function App() {
  const [activePage, setActivePage] = useState("Dashboard");
  const [dataRegist, SetDataRegist] = useState(0);
  const [dataDeposit, SetDataDeposit] = useState(0);
  const [dataDepositPrice, SetDataDepositPrice] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const years = [2023, 2024, 2025];

  const [selectedMonth, setSelectedMonth] = useState("Januari");
  const [selectedYear, setSelectedYear] = useState(2023);
  const handleGetTotal = async () => {
    if (!selectedMonth) {
      setError("Pilih bulan terlebih dahulu!");
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const resDep = await axiosClient.post("/total-deposit", { bulan: selectedMonth });
      const res = await axiosClient.post("/total-regist", { bulan: selectedMonth });
      SetDataRegist(res.data.total_registrasi);
      SetDataDeposit(resDep.data.jumlah_deposit);
      SetDataDepositPrice(resDep.data.total_harga)
    } catch (err: any) {
      setError(err.response?.data?.error || "Terjadi kesalahan");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    handleGetTotal();
  }, [selectedMonth]);

  return (
    <SidebarProvider>
      <div className="min-h-screen w-full flex flex-col bg-black text-white font-['Roboto']">
        <header className="sticky top-0 z-50 flex justify-between items-center px-6 py-4 bg-[#050911] border-b border-gray-800 shadow-md">
          <img src={logo} alt="logo" className="w-10 h-10" />
          <Button variant="default" className="text-white bg-transparent">
            Keluar
          </Button>
        </header>
        <div className="flex flex-1">
          <Sidebar className="static border-none">
            <SidebarContent className="bg-[#050911] ">
              <SidebarGroup>
                <SidebarGroupLabel>Application</SidebarGroupLabel>
                <SidebarGroupContent>
                  <SidebarMenu>
                    {items.map((item) => (
                      <SidebarMenuItem key={item.title}>
                        <SidebarMenuButton
                          asChild
                          onClick={() => setActivePage(item.title)}
                          className={`${
                            activePage === item.title
                              ? " text-[#d78a37]"
                              : "text-gray-500"
                          }`}
                        >
                          <a
                            href={item.url}
                            className="flex items-center gap-2"
                          >
                            <item.icon className="w-4 h-4" />
                            <span>{item.title}</span>
                          </a>
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    ))}
                  </SidebarMenu>
                </SidebarGroupContent>
              </SidebarGroup>
            </SidebarContent>
          </Sidebar>

          <main className="flex-1 p-8">
            {activePage === "Dashboard" ? (
              <div>
                <div className="flex justify-between items-center">
                  <div className="">
                    <h1 className="text-2xl font-semibold mb-1">
                      Welcome <span className="text-white">John Doe</span>
                    </h1>
                    <p className="text-gray-500 mb-6">How are you today...</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <p className="text-white ju mb-6">Filter By:</p>
                    <div className="flex justify-end gap-4 mb-6">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button
                            variant="outline"
                            className="bg-[#0b0f1a] text-gray-300 border-gray-700 hover:bg-[#141820] hover:text-white"
                          >
                            {selectedMonth}{" "}
                            <ChevronDown className="ml-2 h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent
                          align="end"
                          className="bg-[#0b0f1a] text-white border border-gray-800"
                        >
                          {months.map((month) => (
                            <DropdownMenuItem
                              key={month}
                              onClick={() => setSelectedMonth(month)}
                              className={`cursor-pointer ${
                                selectedMonth === month ? "text-[#d78a37]" : ""
                              }`}
                            >
                              {month}
                            </DropdownMenuItem>
                          ))}
                        </DropdownMenuContent>
                      </DropdownMenu>

                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button
                            variant="outline"
                            className="bg-[#0b0f1a] text-gray-300 border-gray-700 hover:bg-[#141820] hover:text-white"
                          >
                            {selectedYear}{" "}
                            <ChevronDown className="ml-2 h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent
                          align="end"
                          className="bg-[#0b0f1a] text-white border border-gray-800"
                        >
                          {years.map((year) => (
                            <DropdownMenuItem
                              key={year}
                              onClick={() => setSelectedYear(year)}
                              className={`cursor-pointer ${
                                selectedYear === year ? "text-[#d78a37]" : ""
                              }`}
                            >
                              {year}
                            </DropdownMenuItem>
                          ))}
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 lg:gap-6">
                  <div>
                    <Card className="bg-[#0b0f1a] border-none text-white">
                      <CardHeader>
                        <CardTitle>Bar Chart</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <ResponsiveContainer width="100%" height={200}>
                          <BarChart data={chartData}>
                            <CartesianGrid
                              strokeDasharray="3 3"
                              stroke="#1f2937"
                            />
                            <XAxis dataKey="name" stroke="#9ca3af" />
                            <YAxis stroke="#9ca3af" />
                            <Tooltip />
                            <Bar
                              dataKey="value"
                              fill="#10b981"
                              radius={[4, 4, 0, 0]}
                            />
                          </BarChart>
                        </ResponsiveContainer>
                      </CardContent>
                    </Card>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 lg:gap-6">
                    <Card className="bg-[#0b0f1a] border-none text-white">
                      <CardHeader>
                        <div className="flex items-center gap-2">
                          <Cpu />
                          <CardTitle>Total Deposit</CardTitle>
                        </div>
                        <CardDescription>IDR {dataDepositPrice}</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <p className="text-gray-400 text-sm">
                          {dataDeposit} Deposit(s)
                        </p>
                      </CardContent>
                    </Card>

                    <Card className="bg-[#0b0f1a] border-none text-white">
                      <CardHeader>
                        <div className="flex items-center gap-2">
                          <Cpu />
                          <CardTitle>Total Withdraw</CardTitle>
                        </div>
                        <CardDescription>IDR 0</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <p className="text-gray-400 text-sm">0 Withdraw(s)</p>
                      </CardContent>
                    </Card>

                    <Card className="bg-[#0b0f1a] border-none text-white">
                      <CardHeader>
                        <div className="flex items-center gap-2">
                          <Cpu />
                          <CardTitle>Total Verified KYC</CardTitle>
                        </div>
                        <CardDescription>0 Verified</CardDescription>
                      </CardHeader>
                    </Card>

                    <Card className="bg-[#0b0f1a] border-none text-white">
                      <CardHeader>
                        <div className="flex items-center gap-2">
                          <Cpu />
                          <CardTitle>Total Registration</CardTitle>
                        </div>
                        <CardDescription>
                          {dataRegist} Registered
                        </CardDescription>
                      </CardHeader>
                    </Card>
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center mt-10 text-gray-500">
                <h2 className="text-2xl font-semibold">{activePage}</h2>
                <p>No content available for this page yet.</p>
              </div>
            )}
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}

export default App;
