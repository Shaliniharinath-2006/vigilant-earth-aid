import { ReactNode, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import {
  Shield,
  Home,
  Map,
  Scale,
  Bell,
  Users,
  Building2,
  Heart,
  Microscope,
  Stethoscope,
  Menu,
  LogOut,
  Settings,
  ChevronRight,
} from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { cn } from "@/lib/utils";

interface DashboardLayoutProps {
  children: ReactNode;
}

const roleNavItems = {
  public: [
    { href: "/dashboard/public", label: "Dashboard", icon: Home },
    { href: "/dashboard/public/map", label: "Live Map", icon: Map },
    { href: "/dashboard/public/legal", label: "Legal Aid", icon: Scale },
    { href: "/dashboard/public/alerts", label: "Alerts", icon: Bell },
  ],
  ngo: [
    { href: "/dashboard/ngo", label: "Dashboard", icon: Home },
    { href: "/dashboard/ngo/cases", label: "Case Review", icon: Scale },
    { href: "/dashboard/ngo/volunteers", label: "Volunteers", icon: Users },
    { href: "/dashboard/ngo/alerts", label: "Alerts", icon: Bell },
  ],
  government: [
    { href: "/dashboard/government", label: "Dashboard", icon: Home },
    { href: "/dashboard/government/monitoring", label: "Monitoring", icon: Map },
    { href: "/dashboard/government/cases", label: "Cases", icon: Scale },
    { href: "/dashboard/government/resources", label: "Resources", icon: Building2 },
  ],
  first_responder: [
    { href: "/dashboard/responder", label: "Dashboard", icon: Home },
    { href: "/dashboard/responder/alerts", label: "Active Alerts", icon: Bell },
    { href: "/dashboard/responder/dispatch", label: "Dispatch", icon: Stethoscope },
  ],
  donor: [
    { href: "/dashboard/donor", label: "Dashboard", icon: Home },
    { href: "/dashboard/donor/donate", label: "Donate", icon: Heart },
    { href: "/dashboard/donor/impact", label: "Impact", icon: Users },
  ],
  researcher: [
    { href: "/dashboard/researcher", label: "Dashboard", icon: Home },
    { href: "/dashboard/researcher/data", label: "Data Explorer", icon: Microscope },
    { href: "/dashboard/researcher/predictions", label: "AI Predictions", icon: Map },
  ],
};

const roleLabels = {
  public: "Public User",
  ngo: "NGO",
  government: "Government Official",
  first_responder: "First Responder",
  donor: "Donor",
  researcher: "Researcher",
};

const roleIcons = {
  public: Users,
  ngo: Heart,
  government: Building2,
  first_responder: Stethoscope,
  donor: Heart,
  researcher: Microscope,
};

export function DashboardLayout({ children }: DashboardLayoutProps) {
  const { user, profile, signOut } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const role = profile?.role || "public";
  const navItems = roleNavItems[role] || roleNavItems.public;
  const RoleIcon = roleIcons[role];

  const handleSignOut = async () => {
    await signOut();
    navigate("/");
  };

  const Sidebar = ({ mobile = false }: { mobile?: boolean }) => (
    <div className={cn("flex flex-col h-full", mobile ? "pt-4" : "")}>
      {/* Logo */}
      <div className="p-4 border-b border-border">
        <Link to="/" className="flex items-center gap-2">
          <div className="h-9 w-9 rounded-lg gradient-primary flex items-center justify-center">
            <Shield className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="font-display text-xl font-bold">ALERTRIX</span>
        </Link>
      </div>

      {/* Role Badge */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center gap-3 p-3 rounded-lg bg-secondary/50">
          <div className="p-2 rounded-lg bg-primary/10">
            <RoleIcon className="h-4 w-4 text-primary" />
          </div>
          <div>
            <p className="text-sm font-medium">{roleLabels[role]}</p>
            <p className="text-xs text-muted-foreground">Active Dashboard</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1">
        {navItems.map((item) => {
          const isActive = location.pathname === item.href;
          return (
            <Link
              key={item.href}
              to={item.href}
              onClick={() => mobile && setIsSidebarOpen(false)}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                isActive
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted"
              )}
            >
              <item.icon className="h-4 w-4" />
              {item.label}
              {isActive && <ChevronRight className="h-4 w-4 ml-auto" />}
            </Link>
          );
        })}
      </nav>

      {/* Quick Access to Other Dashboards */}
      <div className="p-4 border-t border-border">
        <p className="text-xs text-muted-foreground mb-2">Switch Dashboard</p>
        <div className="grid grid-cols-3 gap-2">
          {Object.entries(roleIcons).map(([r, Icon]) => (
            <Button
              key={r}
              variant={r === role ? "secondary" : "ghost"}
              size="sm"
              className="h-auto py-2 flex flex-col gap-1"
              onClick={() => {
                navigate(`/dashboard/${r === "first_responder" ? "responder" : r}`);
                mobile && setIsSidebarOpen(false);
              }}
            >
              <Icon className="h-4 w-4" />
              <span className="text-[10px]">{r.slice(0, 3).toUpperCase()}</span>
            </Button>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-background">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:z-50 lg:block lg:w-64 lg:border-r lg:border-border lg:bg-card">
        <Sidebar />
      </aside>

      {/* Mobile Header */}
      <header className="lg:hidden sticky top-0 z-50 flex items-center justify-between h-16 px-4 border-b border-border bg-card">
        <Sheet open={isSidebarOpen} onOpenChange={setIsSidebarOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon">
              <Menu className="h-5 w-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="p-0 w-72">
            <Sidebar mobile />
          </SheetContent>
        </Sheet>

        <Link to="/" className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-lg gradient-primary flex items-center justify-center">
            <Shield className="h-4 w-4 text-primary-foreground" />
          </div>
          <span className="font-display text-lg font-bold">ALERTRIX</span>
        </Link>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon">
              <Avatar className="h-8 w-8">
                <AvatarFallback className="bg-primary/10 text-primary">
                  {profile?.full_name?.charAt(0) || user?.email?.charAt(0) || "U"}
                </AvatarFallback>
              </Avatar>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>
              {profile?.full_name || user?.email}
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={handleSignOut}>
              <LogOut className="h-4 w-4 mr-2" />
              Sign Out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </header>

      {/* Main Content */}
      <main className="lg:pl-64">
        {/* Desktop Header */}
        <header className="hidden lg:flex items-center justify-between h-16 px-6 border-b border-border bg-card">
          <div>
            <h1 className="text-lg font-semibold font-display">
              {navItems.find((item) => item.href === location.pathname)?.label || "Dashboard"}
            </h1>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon">
              <Bell className="h-5 w-5" />
            </Button>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="gap-2">
                  <Avatar className="h-8 w-8">
                    <AvatarFallback className="bg-primary/10 text-primary">
                      {profile?.full_name?.charAt(0) || user?.email?.charAt(0) || "U"}
                    </AvatarFallback>
                  </Avatar>
                  <span className="hidden md:inline">{profile?.full_name || user?.email}</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel>
                  <div>
                    <p>{profile?.full_name || "User"}</p>
                    <p className="text-xs text-muted-foreground font-normal">{user?.email}</p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <Settings className="h-4 w-4 mr-2" />
                  Settings
                </DropdownMenuItem>
                <DropdownMenuItem onClick={handleSignOut}>
                  <LogOut className="h-4 w-4 mr-2" />
                  Sign Out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        {/* Page Content */}
        <div className="p-6">{children}</div>
      </main>
    </div>
  );
}
