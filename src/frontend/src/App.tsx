import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Activity,
  Bell,
  Bot,
  Brain,
  CalendarCheck,
  CalendarDays,
  ChevronDown,
  ClipboardList,
  Droplets,
  FileBarChart,
  FileText,
  HeartPulse,
  HelpCircle,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageSquare,
  Pill,
  RefreshCw,
  Search,
  Settings,
  Stethoscope,
  TrendingUp,
  Upload,
  User,
  Video,
  X,
  XCircle,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

const navItems = [
  { icon: LayoutDashboard, label: "Dashboard", active: true },
  { icon: Bot, label: "Ask AI", active: false },
  { icon: Stethoscope, label: "Find Doctors", active: false },
  { icon: CalendarDays, label: "My Appointments", active: false },
  { icon: FileText, label: "Medical Records", active: false },
  { icon: Pill, label: "Prescriptions", active: false },
  { icon: Activity, label: "Health Monitoring", active: false },
  { icon: Settings, label: "Settings", active: false },
];

const quickActions = [
  {
    icon: CalendarCheck,
    title: "Book Appointment",
    desc: "Find and book appointments with trusted doctors.",
    btn: "Book Now",
    color: "oklch(0.55 0.18 255)",
    colorDim: "oklch(0.55 0.18 255 / 0.12)",
    ocid: "book_appointment",
  },
  {
    icon: MessageSquare,
    title: "Ask AI Health Agent",
    desc: "Chat with AI and describe your symptoms.",
    btn: "Start Chat",
    color: "oklch(0.68 0.20 145)",
    colorDim: "oklch(0.68 0.20 145 / 0.12)",
    ocid: "ask_ai",
  },
  {
    icon: Upload,
    title: "Upload Medical Records",
    desc: "Store your reports and prescriptions securely.",
    btn: "Upload Files",
    color: "oklch(0.72 0.15 55)",
    colorDim: "oklch(0.72 0.15 55 / 0.12)",
    ocid: "upload_records",
  },
  {
    icon: HeartPulse,
    title: "Health Monitoring",
    desc: "Track your daily health data and AI insights.",
    btn: "View Details",
    color: "oklch(0.60 0.22 15)",
    colorDim: "oklch(0.60 0.22 15 / 0.12)",
    ocid: "health_monitoring",
  },
];

const stats = [
  {
    label: "Total Appointments",
    value: "12",
    icon: CalendarDays,
    color: "oklch(0.55 0.18 255)",
  },
  {
    label: "AI Health Queries",
    value: "28",
    icon: Brain,
    color: "oklch(0.68 0.20 145)",
  },
  {
    label: "Medical Records Stored",
    value: "15",
    icon: FileBarChart,
    color: "oklch(0.72 0.15 55)",
  },
];

function Sidebar({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <>
      {open && (
        <button
          type="button"
          aria-label="Close sidebar"
          className="fixed inset-0 z-20 bg-black/60 lg:hidden w-full h-full border-0 p-0 cursor-default"
          onClick={onClose}
          onKeyDown={(e) => e.key === "Escape" && onClose()}
        />
      )}

      <aside
        className={`fixed top-0 left-0 h-full z-30 flex flex-col sidebar-glass transition-transform duration-300
          ${open ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0 lg:static lg:z-auto`}
        style={{ width: "260px", minWidth: "260px" }}
      >
        {/* Logo */}
        <div
          className="flex items-center gap-3 px-5 py-5 border-b"
          style={{ borderColor: "rgba(255,255,255,0.06)" }}
        >
          <div
            className="flex items-center justify-center rounded-xl font-bold text-white text-lg"
            style={{
              width: 38,
              height: 38,
              background:
                "linear-gradient(135deg, oklch(0.55 0.18 255), oklch(0.45 0.20 265))",
              boxShadow: "0 4px 12px oklch(0.55 0.18 255 / 0.4)",
            }}
          >
            V
          </div>
          <span className="text-xl font-bold tracking-widest text-white">
            VEDARIX
          </span>
          <button
            type="button"
            className="ml-auto lg:hidden text-muted-foreground hover:text-foreground transition-colors"
            onClick={onClose}
            aria-label="Close menu"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search */}
        <div className="px-4 py-4">
          <div
            className="flex items-center gap-2 rounded-xl px-3 py-2"
            style={{
              background: "oklch(0.18 0.012 235 / 0.8)",
              border: "1px solid rgba(255,255,255,0.06)",
            }}
          >
            <Search
              className="w-4 h-4"
              style={{ color: "oklch(0.68 0.015 240)" }}
            />
            <span
              className="text-sm"
              style={{ color: "oklch(0.68 0.015 240)" }}
            >
              Search...
            </span>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 space-y-1 overflow-y-auto">
          {navItems.map((item) => (
            <button
              key={item.label}
              type="button"
              data-ocid={`nav_${item.label.toLowerCase().replace(/\s+/g, "_")}.link`}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 text-left
                ${item.active ? "nav-active" : "text-muted-foreground hover:text-foreground hover:bg-white/5"}`}
            >
              <item.icon className="w-5 h-5 flex-shrink-0" />
              {item.label}
            </button>
          ))}
        </nav>

        {/* User Footer */}
        <div
          className="p-4 border-t"
          style={{ borderColor: "rgba(255,255,255,0.06)" }}
        >
          <div className="flex items-center gap-3">
            <Avatar className="w-8 h-8">
              <AvatarFallback
                style={{
                  background: "oklch(0.55 0.18 255 / 0.3)",
                  color: "oklch(0.72 0.18 255)",
                }}
              >
                J
              </AvatarFallback>
            </Avatar>
            <div>
              <p className="text-sm font-medium text-foreground">John</p>
              <p className="text-xs text-muted-foreground">john@vedarix.com</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}

function TopBar({ onMenuClick }: { onMenuClick: () => void }) {
  return (
    <header className="topbar-glass sticky top-0 z-10 flex items-center justify-between px-5 py-3">
      <div className="flex items-center gap-3">
        <button
          type="button"
          className="lg:hidden text-muted-foreground hover:text-foreground transition-colors"
          onClick={onMenuClick}
          data-ocid="nav_menu.button"
          aria-label="Open menu"
        >
          <Menu className="w-5 h-5" />
        </button>
        <h1 className="text-lg font-semibold text-foreground">Dashboard</h1>
      </div>

      <div className="flex items-center gap-3">
        <button
          type="button"
          aria-label="Help"
          className="text-muted-foreground hover:text-foreground transition-colors p-2 rounded-lg hover:bg-white/5"
        >
          <HelpCircle className="w-5 h-5" />
        </button>

        <button
          type="button"
          aria-label="Notifications"
          className="relative text-muted-foreground hover:text-foreground transition-colors p-2 rounded-lg hover:bg-white/5"
          data-ocid="notifications.button"
        >
          <Bell className="w-5 h-5" />
          <span
            className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full"
            style={{ background: "oklch(0.55 0.18 255)" }}
          />
        </button>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              type="button"
              className="flex items-center gap-2 px-3 py-1.5 rounded-xl hover:bg-white/5 transition-colors"
              data-ocid="user_menu.button"
            >
              <Avatar className="w-8 h-8">
                <AvatarFallback
                  style={{
                    background:
                      "linear-gradient(135deg, oklch(0.55 0.18 255), oklch(0.45 0.20 265))",
                    color: "white",
                    fontSize: "13px",
                    fontWeight: 600,
                  }}
                >
                  J
                </AvatarFallback>
              </Avatar>
              <span className="text-sm font-medium text-foreground hidden sm:block">
                John
              </span>
              <ChevronDown className="w-4 h-4 text-muted-foreground" />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            align="end"
            className="w-44"
            style={{
              background: "oklch(0.14 0.010 235)",
              border: "1px solid rgba(255,255,255,0.08)",
            }}
          >
            <DropdownMenuItem
              data-ocid="user_menu.profile.link"
              className="gap-2 cursor-pointer"
            >
              <User className="w-4 h-4" /> Profile
            </DropdownMenuItem>
            <DropdownMenuItem
              data-ocid="user_menu.settings.link"
              className="gap-2 cursor-pointer"
            >
              <Settings className="w-4 h-4" /> Settings
            </DropdownMenuItem>
            <DropdownMenuSeparator
              style={{ background: "rgba(255,255,255,0.06)" }}
            />
            <DropdownMenuItem
              data-ocid="user_menu.logout.button"
              className="gap-2 cursor-pointer text-destructive focus:text-destructive"
            >
              <LogOut className="w-4 h-4" /> Logout
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}

function DashboardContent() {
  const cardStyle = {
    background: "oklch(0.14 0.010 235 / 0.9)",
    border: "1px solid rgba(255,255,255,0.06)",
    borderRadius: "14px",
    boxShadow: "0 4px 24px rgba(0,0,0,0.35)",
  };

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      {/* Welcome Section */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        style={{
          ...cardStyle,
          background:
            "linear-gradient(135deg, oklch(0.14 0.012 248) 0%, oklch(0.12 0.010 255) 100%)",
          borderLeft: "1px solid oklch(0.55 0.18 255 / 0.3)",
        }}
        className="p-6"
        data-ocid="welcome.card"
      >
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">
              Welcome Back, John 👋
            </h2>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-md">
              Manage your health, appointments, and AI assistance in one place.
            </p>
          </div>
          <Button
            data-ocid="welcome.primary_button"
            className="self-start sm:self-auto px-6 py-2.5 rounded-xl font-semibold text-sm text-white"
            style={{
              background:
                "linear-gradient(135deg, oklch(0.55 0.18 255), oklch(0.50 0.20 265))",
            }}
          >
            Get Started
          </Button>
        </div>
      </motion.div>

      {/* Quick Actions */}
      <motion.section
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
      >
        <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">
          Quick Actions
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {quickActions.map((action, i) => (
            <motion.div
              key={action.title}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.15 + i * 0.07 }}
              style={cardStyle}
              className="p-4 flex flex-col gap-3"
              data-ocid={`${action.ocid}.card`}
            >
              <div className="flex items-start gap-3">
                <div
                  className="flex items-center justify-center rounded-xl p-2.5 flex-shrink-0"
                  style={{ background: action.colorDim }}
                >
                  <action.icon
                    className="w-5 h-5"
                    style={{ color: action.color }}
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-foreground">
                    {action.title}
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">
                    {action.desc}
                  </p>
                </div>
              </div>
              <Button
                size="sm"
                data-ocid={`${action.ocid}.primary_button`}
                className="self-start rounded-lg text-xs font-semibold px-4 py-1.5 text-white"
                style={{ background: action.color }}
              >
                {action.btn}
              </Button>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Appointments + AI Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.25 }}
          style={cardStyle}
          className="p-5"
          data-ocid="appointments.card"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-foreground">
              Upcoming Appointments
            </h3>
            <Badge
              className="text-xs px-2 py-0.5 rounded-full"
              style={{
                background: "oklch(0.55 0.18 255 / 0.15)",
                color: "oklch(0.72 0.18 255)",
                border: "none",
              }}
            >
              1 scheduled
            </Badge>
          </div>

          <div
            className="rounded-xl p-4"
            style={{
              background: "oklch(0.18 0.012 235 / 0.6)",
              border: "1px solid rgba(255,255,255,0.05)",
            }}
          >
            <div className="flex items-center gap-3 mb-3">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm flex-shrink-0"
                style={{
                  background:
                    "linear-gradient(135deg, oklch(0.55 0.18 255 / 0.3), oklch(0.45 0.20 265 / 0.3))",
                  color: "oklch(0.72 0.18 255)",
                }}
              >
                RS
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-foreground">
                  Dr. Rahul Sharma
                </p>
                <p className="text-xs text-muted-foreground">Cardiologist</p>
              </div>
              <div className="text-right">
                <p className="text-xs font-medium text-foreground">
                  15 Sept 2026
                </p>
                <p className="text-xs text-muted-foreground">10:30 AM</p>
              </div>
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              <Button
                size="sm"
                data-ocid="appointments.join.primary_button"
                className="flex items-center gap-1.5 rounded-lg text-xs font-semibold px-3 text-white"
                style={{
                  background:
                    "linear-gradient(135deg, oklch(0.55 0.18 255), oklch(0.50 0.20 265))",
                }}
              >
                <Video className="w-3.5 h-3.5" />
                Join Consultation
              </Button>
              <Button
                size="sm"
                variant="outline"
                data-ocid="appointments.reschedule.secondary_button"
                className="flex items-center gap-1.5 rounded-lg text-xs font-medium px-3"
                style={{
                  background: "transparent",
                  border: "1px solid rgba(255,255,255,0.12)",
                  color: "oklch(0.80 0.01 240)",
                }}
              >
                <RefreshCw className="w-3.5 h-3.5" />
                Reschedule
              </Button>
              <Button
                size="sm"
                variant="ghost"
                data-ocid="appointments.cancel.delete_button"
                className="flex items-center gap-1.5 rounded-lg text-xs font-medium px-3"
                style={{
                  color: "oklch(0.65 0.18 25)",
                  background: "oklch(0.52 0.22 25 / 0.12)",
                }}
              >
                <XCircle className="w-3.5 h-3.5" />
                Cancel
              </Button>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.3 }}
          style={{
            ...cardStyle,
            background:
              "linear-gradient(145deg, oklch(0.14 0.012 248), oklch(0.12 0.010 255))",
          }}
          className="p-5"
          data-ocid="ai_insights.card"
        >
          <div className="flex items-center gap-2 mb-4">
            <div
              className="p-2 rounded-xl"
              style={{ background: "oklch(0.55 0.18 255 / 0.15)" }}
            >
              <Brain
                className="w-5 h-5"
                style={{ color: "oklch(0.72 0.18 255)" }}
              />
            </div>
            <h3 className="text-sm font-semibold text-foreground">
              AI Health Insights
            </h3>
            <Badge
              className="ml-auto text-xs px-2 py-0.5 rounded-full"
              style={{
                background: "oklch(0.55 0.18 255 / 0.15)",
                color: "oklch(0.72 0.18 255)",
                border: "none",
              }}
            >
              New
            </Badge>
          </div>

          <div
            className="rounded-xl p-4 mb-4"
            style={{
              background: "oklch(0.18 0.012 255 / 0.5)",
              border: "1px solid oklch(0.55 0.18 255 / 0.15)",
            }}
          >
            <p className="text-sm text-foreground leading-relaxed">
              Based on your recent symptoms, consulting a{" "}
              <span
                style={{ color: "oklch(0.72 0.18 255)" }}
                className="font-semibold"
              >
                cardiologist
              </span>{" "}
              may be recommended.
            </p>
          </div>

          <Button
            size="sm"
            data-ocid="ai_insights.find_doctor.primary_button"
            className="flex items-center gap-2 rounded-lg text-xs font-semibold px-4 text-white"
            style={{
              background:
                "linear-gradient(135deg, oklch(0.55 0.18 255), oklch(0.50 0.20 265))",
            }}
          >
            <Stethoscope className="w-4 h-4" />
            Find Doctor
          </Button>
        </motion.div>
      </div>

      {/* Medical Records + Health Tip */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.35 }}
          style={cardStyle}
          className="p-5"
          data-ocid="medical_records.card"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-foreground">
              Medical Records
            </h3>
            <span className="text-xs text-muted-foreground">15 records</span>
          </div>

          <div className="space-y-2.5 mb-4">
            {[
              {
                name: "Blood Test Report",
                date: "Uploaded 10 Sept",
                icon: FileBarChart,
                color: "oklch(0.60 0.22 15)",
              },
              {
                name: "Prescription",
                date: "Uploaded 12 Sept",
                icon: ClipboardList,
                color: "oklch(0.68 0.20 145)",
              },
            ].map((record, i) => (
              <div
                key={record.name}
                data-ocid={`medical_records.item.${i + 1}`}
                className="flex items-center gap-3 p-3 rounded-xl"
                style={{
                  background: "oklch(0.18 0.012 235 / 0.5)",
                  border: "1px solid rgba(255,255,255,0.04)",
                }}
              >
                <div
                  className="p-2 rounded-lg flex-shrink-0"
                  style={{ background: record.color.replace(")", " / 0.15)") }}
                >
                  <record.icon
                    className="w-4 h-4"
                    style={{ color: record.color }}
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground truncate">
                    {record.name}
                  </p>
                  <p className="text-xs text-muted-foreground">{record.date}</p>
                </div>
                <FileText className="w-4 h-4 text-muted-foreground flex-shrink-0" />
              </div>
            ))}
          </div>

          <Button
            size="sm"
            variant="outline"
            data-ocid="medical_records.upload_button"
            className="flex items-center gap-2 rounded-lg text-xs font-semibold px-4"
            style={{
              background: "transparent",
              border: "1px solid rgba(255,255,255,0.12)",
              color: "oklch(0.80 0.01 240)",
            }}
          >
            <Upload className="w-4 h-4" />
            Upload New Record
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.4 }}
          style={{
            ...cardStyle,
            background:
              "linear-gradient(145deg, oklch(0.13 0.014 210), oklch(0.12 0.010 230))",
          }}
          className="p-5 flex flex-col"
          data-ocid="health_tip.card"
        >
          <div className="flex items-center gap-2 mb-4">
            <div
              className="p-2 rounded-xl"
              style={{ background: "oklch(0.55 0.16 210 / 0.20)" }}
            >
              <Droplets
                className="w-5 h-5"
                style={{ color: "oklch(0.65 0.18 210)" }}
              />
            </div>
            <h3 className="text-sm font-semibold text-foreground">
              Health Tip of the Day
            </h3>
          </div>

          <div
            className="rounded-xl p-4 flex-1"
            style={{
              background: "oklch(0.55 0.16 210 / 0.10)",
              border: "1px solid oklch(0.55 0.16 210 / 0.20)",
            }}
          >
            <p className="text-sm text-foreground leading-relaxed">
              💧 <strong>Stay Hydrated</strong> — Drink enough water daily to
              maintain hydration and improve overall health.
            </p>
            <p className="text-xs text-muted-foreground mt-2">
              Aim for 8–10 glasses per day
            </p>
          </div>

          <div className="mt-4 flex items-center gap-2">
            <TrendingUp
              className="w-4 h-4"
              style={{ color: "oklch(0.68 0.20 145)" }}
            />
            <span className="text-xs text-muted-foreground">
              You've tracked hydration for 5 days straight!
            </span>
          </div>
        </motion.div>
      </div>

      {/* Stats Section */}
      <motion.section
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.45 }}
        data-ocid="stats.section"
      >
        <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">
          Your Health Stats
        </h3>
        <div
          className="rounded-2xl p-5 grid grid-cols-1 sm:grid-cols-3 gap-4"
          style={{
            background: "oklch(0.14 0.010 235 / 0.9)",
            border: "1px solid rgba(255,255,255,0.06)",
            boxShadow: "0 4px 24px rgba(0,0,0,0.35)",
          }}
        >
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: 0.5 + i * 0.07 }}
              data-ocid={`stats.item.${i + 1}`}
              className="flex items-center gap-4 p-4 rounded-xl"
              style={{
                background: "oklch(0.18 0.012 235 / 0.5)",
                border: "1px solid rgba(255,255,255,0.04)",
              }}
            >
              <div
                className="p-3 rounded-xl flex-shrink-0"
                style={{ background: stat.color.replace(")", " / 0.15)") }}
              >
                <stat.icon className="w-6 h-6" style={{ color: stat.color }} />
              </div>
              <div>
                <p className="text-3xl font-bold text-foreground">
                  {stat.value}
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  {stat.label}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Footer */}
      <footer className="pt-2 pb-4 flex items-center justify-center">
        <p className="text-xs text-muted-foreground">
          &copy; {new Date().getFullYear()}. Built with ❤️ using{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-foreground transition-colors underline underline-offset-2"
          >
            caffeine.ai
          </a>
        </p>
      </footer>
    </main>
  );
}

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div
      className="flex h-screen overflow-hidden"
      style={{ background: "oklch(0.10 0.008 240)" }}
    >
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <TopBar onMenuClick={() => setSidebarOpen(true)} />
        <DashboardContent />
      </div>
    </div>
  );
}
