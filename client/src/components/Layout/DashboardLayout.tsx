import { ReactNode } from "react";
import { Link, useLocation } from "wouter";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import {
  BarChart3,
  Users,
  UserCheck,
  DollarSign,
  Calendar,
  Ticket,
  BookOpen,
  Image,
  Bell,
  LogOut,
  Settings,
  Heart,
  Newspaper,
  GraduationCap
} from "lucide-react";

interface DashboardLayoutProps {
  children: ReactNode;
  activeSection: string;
}

const navigationItems = [
  { id: "overview", label: "Visão Geral", icon: BarChart3, path: "/dashboard/overview", roles: null },
  { id: "members", label: "Membros", icon: Users, path: "/dashboard/members", roles: ['admin', 'secretary', 'leader'] },
  { id: "groups", label: "Grupos", icon: UserCheck, path: "/dashboard/groups", roles: ['admin', 'leader'] },
  { id: "ministries", label: "Ministérios", icon: Heart, path: "/dashboard/ministries", roles: null },
  { id: "news", label: "Notícias e Avisos", icon: Newspaper, path: "/dashboard/news", roles: ['admin', 'media', 'youth'] },
  { id: "financial", label: "Financeiro", icon: DollarSign, path: "/dashboard/financial", roles: ['admin', 'financial', 'secretary'] },
  { id: "seminary", label: "Seminário", icon: GraduationCap, path: "/dashboard/seminary", roles: ['admin', 'leader', 'secretary'] },
  { id: "events", label: "Eventos", icon: Calendar, path: "/dashboard/events", roles: ['admin', 'media', 'youth', 'financial'] },
  { id: "tickets", label: "Ingressos", icon: Ticket, path: "/dashboard/tickets", roles: ['admin', 'media', 'youth', 'financial'] },
  { id: "teaching", label: "Ensino", icon: BookOpen, path: "/dashboard/teaching", roles: ['admin', 'secretary', 'leader'] },
  { id: "media", label: "Mídias", icon: Image, path: "/dashboard/media", roles: ['admin', 'media', 'youth'] },
  { id: "settings", label: "Configurações", icon: Settings, path: "/dashboard/settings", roles: ['admin'] },
];

const getTitleForSection = (section: string) => {
  const titles: Record<string, string> = {
    overview: "Visão Geral",
    members: "Gestão de Membros",
    groups: "Grupos e Células",
    ministries: "Gestão de Ministérios",
    news: "Notícias e Avisos",
    financial: "Gestão Financeira",
    seminary: "Seminário Teológico",
    events: "Eventos e Agenda",
    tickets: "Sistema de Ingressos",
    teaching: "Ensino e Discipulado",
    media: "Gestão de Mídias",
    settings: "Configurações do Sistema",
  };
  return titles[section] || "Dashboard";
};

export default function DashboardLayout({ children, activeSection }: DashboardLayoutProps) {
  const { user } = useAuth();
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  const handleLogout = () => {
    toast({
      title: "Logout realizado com sucesso!",
      description: "Você será redirecionado para a página inicial.",
      variant: "default",
    });
    setTimeout(() => {
      window.location.href = "/api/logout";
    }, 500);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Sidebar */}
      <div className="fixed inset-y-0 left-0 w-64 bg-card shadow-lg z-40 border-r">
        <div className="p-6">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-lg flex items-center justify-center overflow-hidden">
              <img src="/abba-logo.png" alt="Abba International Church" className="w-10 h-10 object-cover" />
            </div>
            <div>
              <h2 className="font-bold text-foreground">Abba Church</h2>
              <p className="text-sm text-muted-foreground">Sistema de Gestão</p>
            </div>
          </div>
        </div>
        
        <nav className="px-6 pb-6">
          <div className="space-y-2">
            {navigationItems
              .filter((item) => {
                // Se roles é null, todos podem ver
                if (!item.roles) return true;
                // Se o usuário não tem role, não pode ver itens com restrição
                if (!user?.role) return false;
                // Verifica se a role do usuário está na lista de roles permitidas
                return item.roles.includes(user.role);
              })
              .map((item) => {
              const Icon = item.icon;
              const isActive = activeSection === item.id;
              
              return (
                <Link key={item.id} href={item.path}>
                  <a 
                    className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors w-full text-left ${
                      isActive 
                        ? "bg-primary/10 text-primary font-medium" 
                        : "text-muted-foreground hover:bg-muted hover:text-foreground"
                    }`}
                    data-testid={`nav-${item.id}`}
                  >
                    <Icon className="w-5 h-5" />
                    <span>{item.label}</span>
                  </a>
                </Link>
              );
            })}
          </div>

          <div className="mt-8 pt-6 border-t border-border">
            <Button
              onClick={handleLogout}
              variant="ghost"
              className="flex items-center space-x-3 px-4 py-3 text-destructive hover:bg-destructive/10 hover:text-destructive w-full justify-start"
              data-testid="logout-button"
            >
              <LogOut className="w-5 h-5" />
              <span>Sair</span>
            </Button>
          </div>
        </nav>
      </div>

      {/* Main Content */}
      <div className="ml-64">
        {/* Top Bar */}
        <div className="bg-card shadow-sm px-6 py-4 border-b">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-foreground" data-testid="page-title">
              {getTitleForSection(activeSection)}
            </h1>
            <div className="flex items-center space-x-4">
              <div className="relative">
                <Button variant="ghost" size="sm" className="relative" data-testid="notifications-button">
                  <Bell className="w-5 h-5" />
                  <Badge 
                    variant="destructive" 
                    className="absolute -top-1 -right-1 w-5 h-5 text-xs p-0 flex items-center justify-center"
                  >
                    3
                  </Badge>
                </Button>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                  <span className="text-primary-foreground text-sm font-semibold">
                    {user?.firstName?.[0]}{user?.lastName?.[0]}
                  </span>
                </div>
                <div>
                  <div className="text-sm font-medium" data-testid="user-name">
                    {user?.firstName} {user?.lastName}
                  </div>
                  <div className="text-xs text-muted-foreground capitalize" data-testid="user-role">
                    {user?.role || 'Membro'}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Dashboard Content */}
        <div className="p-6">
          {children}
        </div>
      </div>
    </div>
  );
}
