import { Request, Response, NextFunction } from "express";

// Definição de permissões por role
export const PERMISSIONS = {
  admin: {
    canAccessAll: true,
    canManageSettings: true,
    canManageUsers: true,
    canManageFinances: true,
    canManageMembers: true,
    canManageSeminary: true,
    canManageTeachings: true,
    canManageEvents: true,
    canManageNews: true,
    canManageMedia: true,
    canApproveContent: true,
  },
  financial: {
    canAccessAll: false,
    canManageSettings: false,
    canManageUsers: false,
    canManageFinances: true, // Acesso total a finanças
    canManageMembers: false,
    canManageSeminary: true, // Pode ver finanças do seminário
    canManageTeachings: false,
    canManageEvents: true, // Pode ver relatórios de ingressos
    canManageNews: false,
    canManageMedia: false,
    canApproveContent: false,
  },
  secretary: {
    canAccessAll: false,
    canManageSettings: false,
    canManageUsers: false,
    canManageFinances: false,
    canManageMembers: true, // Criação de membros
    canManageSeminary: true, // Acesso ao seminário
    canManageTeachings: true, // Acesso a ensinos
    canManageEvents: false,
    canManageNews: false,
    canManageMedia: false,
    canApproveContent: false,
  },
  media: {
    canAccessAll: false,
    canManageSettings: false,
    canManageUsers: false,
    canManageFinances: false,
    canManageMembers: false,
    canManageSeminary: false,
    canManageTeachings: false,
    canManageEvents: true, // Criação de eventos e ingressos
    canManageNews: true, // Notícias e avisos
    canManageMedia: true, // Mídias
    canApproveContent: true, // Pode aprovar conteúdo de youth
  },
  youth: {
    canAccessAll: false,
    canManageSettings: false,
    canManageUsers: false,
    canManageFinances: false,
    canManageMembers: false,
    canManageSeminary: false,
    canManageTeachings: false,
    canManageEvents: true, // Criação de eventos (precisa aprovação)
    canManageNews: true, // Notícias e avisos (precisa aprovação)
    canManageMedia: true, // Mídias (precisa aprovação)
    canApproveContent: false, // NÃO pode aprovar
  },
  member: {
    canAccessAll: false,
    canManageSettings: false,
    canManageUsers: false,
    canManageFinances: false,
    canManageMembers: false,
    canManageSeminary: false,
    canManageTeachings: false,
    canManageEvents: false,
    canManageNews: false,
    canManageMedia: false,
    canApproveContent: false,
  },
  leader: {
    // Mantendo leader para compatibilidade (mesmo que secretary)
    canAccessAll: false,
    canManageSettings: false,
    canManageUsers: false,
    canManageFinances: false,
    canManageMembers: true,
    canManageSeminary: true,
    canManageTeachings: true,
    canManageEvents: false,
    canManageNews: false,
    canManageMedia: false,
    canApproveContent: false,
  },
} as const;

export type UserRole = keyof typeof PERMISSIONS;
export type Permission = keyof typeof PERMISSIONS.admin;

// Middleware para verificar se o usuário está autenticado
export function isAuthenticated(req: Request, res: Response, next: NextFunction) {
  if (req.isAuthenticated && req.isAuthenticated()) {
    return next();
  }
  res.status(401).json({ message: "Não autenticado" });
}

// Middleware para verificar se o usuário tem uma permissão específica
export function hasPermission(permission: Permission) {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.isAuthenticated || !req.isAuthenticated()) {
      return res.status(401).json({ message: "Não autenticado" });
    }

    const userRole = (req.user as any)?.role as UserRole;
    if (!userRole) {
      return res.status(403).json({ message: "Usuário sem role definida" });
    }

    const permissions = PERMISSIONS[userRole];
    if (!permissions) {
      return res.status(403).json({ message: "Role inválida" });
    }

    if (permissions[permission]) {
      return next();
    }

    res.status(403).json({ message: "Sem permissão para esta ação" });
  };
}

// Middleware para verificar se o usuário tem uma das roles especificadas
export function hasRole(...roles: UserRole[]) {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.isAuthenticated || !req.isAuthenticated()) {
      return res.status(401).json({ message: "Não autenticado" });
    }

    const userRole = (req.user as any)?.role as UserRole;
    if (!userRole) {
      return res.status(403).json({ message: "Usuário sem role definida" });
    }

    if (roles.includes(userRole)) {
      return next();
    }

    res.status(403).json({ message: "Sem permissão para esta ação" });
  };
}

// Helper para determinar se conteúdo criado precisa de aprovação
export function needsApproval(userRole: UserRole): boolean {
  return userRole === 'youth';
}

// Helper para obter o status de aprovação inicial baseado na role
export function getInitialApprovalStatus(userRole: UserRole): 'pending' | 'approved' {
  return needsApproval(userRole) ? 'pending' : 'approved';
}
