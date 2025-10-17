import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { setupLocalAuth, hashPassword } from "./localAuth";
import { ministries, insertMinistrySchema, news, type News, type InsertNews, insertEventSchema } from "@shared/schema";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";
import { db } from "./db";
import { eq } from "drizzle-orm";
// TODO: Enable object storage when dependencies are available
// import { ObjectStorageService, ObjectNotFoundError } from "./objectStorage";
// import { ObjectPermission } from "./objectAcl";
import { randomUUID } from "crypto";
import { hasRole, isAuthenticated } from "./permissions";
import multer from "multer";
import XLSX from "xlsx";

// Middleware to check if user is authenticated (legacy - keeping for backwards compatibility)
function isAuthenticatedOld(req: any, res: any, next: any) {
  if (req.isAuthenticated()) {
    return next();
  }
  res.status(401).json({ message: "Não autenticado" });
}

export async function registerRoutes(app: Express): Promise<Server> {
  // Auth middleware with local auth
  await setupLocalAuth(app);

  // User Management Routes (Admin only)
  app.get("/api/users", hasRole("admin"), async (req, res) => {
    try {
      const users = await storage.getAllUsers();
      res.json(users);
    } catch (error) {
      console.error("Error fetching users:", error);
      res.status(500).json({ message: "Erro ao buscar usuários" });
    }
  });

  app.post("/api/users", hasRole("admin"), async (req, res) => {
    try {
      const { email, password, firstName, lastName, role } = req.body;

      if (!email || !password) {
        return res.status(400).json({ message: "Email e senha são obrigatórios" });
      }

      const existingUser = await storage.getUserByEmail(email);
      if (existingUser) {
        return res.status(400).json({ message: "Email já cadastrado" });
      }

      const hashedPassword = await hashPassword(password);
      const user = await storage.createUser({
        email,
        password: hashedPassword,
        firstName,
        lastName,
        role: role || "member",
      });

      res.status(201).json({
        id: user.id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        role: user.role,
      });
    } catch (error) {
      console.error("Error creating user:", error);
      res.status(500).json({ message: "Erro ao criar usuário" });
    }
  });

  app.put("/api/users/:id/role", hasRole("admin"), async (req, res) => {
    try {
      const { id } = req.params;
      const { role } = req.body;

      if (!role) {
        return res.status(400).json({ message: "Role é obrigatória" });
      }

      const user = await storage.getUser(id);
      if (!user) {
        return res.status(404).json({ message: "Usuário não encontrado" });
      }

      await storage.updateUserRole(id, role);
      res.json({ message: "Role atualizada com sucesso" });
    } catch (error) {
      console.error("Error updating user role:", error);
      res.status(500).json({ message: "Erro ao atualizar role" });
    }
  });

  // TODO: Enable object storage routes when dependencies are available
  /*
  const objectStorageService = new ObjectStorageService();
  
  // Object storage routes will be enabled when dependencies are resolved
  */

  // Temporary media route without object storage
  app.put("/api/media", isAuthenticatedOld, async (req, res) => {
    const userId = req.user.id;
    try {
      // Create media item in database
      const mediaItem = await storage.createMediaItem({
        title: req.body.title,
        description: req.body.description,
        type: req.body.type,
        url: req.body.url || req.body.mediaURL,
        thumbnailUrl: req.body.thumbnailUrl,
        albumId: req.body.albumId,
        uploadedBy: userId,
        isPublic: req.body.isPublic,
      });

      res.status(200).json({ mediaItem });
    } catch (error) {
      console.error("Error creating media:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });


  // Dashboard API routes
  
  // Stats for dashboard
  app.get('/api/dashboard/stats', isAuthenticated, async (req, res) => {
    try {
      const [users, groups, events, seminaryStudents, seminaryClasses] = await Promise.all([
        storage.getAllUsers(),
        storage.getAllGroups(),
        storage.getUpcomingEvents(),
        storage.getAllSeminaryStudents(),
        storage.getActiveSeminaryClasses(),
      ]);

      res.json({
        totalMembers: users.length,
        activeGroups: groups.filter(g => g.isActive).length,
        upcomingEvents: events.length,
        seminaryStudents: seminaryStudents.filter(s => s.status === 'active').length,
        seminaryActiveClasses: seminaryClasses.length,
      });
    } catch (error) {
      console.error("Error fetching dashboard stats:", error);
      res.status(500).json({ message: "Failed to fetch dashboard stats" });
    }
  });

  // Birthday users for current month
  app.get('/api/dashboard/birthdays', isAuthenticated, async (req, res) => {
    try {
      const currentMonth = new Date().getMonth() + 1;
      const birthdayUsers = await storage.getBirthdayUsers(currentMonth);
      res.json(birthdayUsers);
    } catch (error) {
      console.error("Error fetching birthday users:", error);
      res.status(500).json({ message: "Failed to fetch birthday users" });
    }
  });

  // Members API
  app.get('/api/members', isAuthenticated, async (req, res) => {
    try {
      const members = await storage.getAllUsers();
      res.json(members);
    } catch (error) {
      console.error("Error fetching members:", error);
      res.status(500).json({ message: "Failed to fetch members" });
    }
  });

  app.post('/api/members', isAuthenticated, async (req, res) => {
    try {
      const { firstName, lastName, email, phone, address, birthDate } = req.body;

      if (!firstName || !lastName || !email) {
        return res.status(400).json({ message: "Nome, sobrenome e email são obrigatórios" });
      }

      const existingUser = await storage.getUserByEmail(email);
      if (existingUser) {
        return res.status(400).json({ message: "Email já cadastrado" });
      }

      const member = await storage.createUser({
        firstName,
        lastName,
        email,
        phone,
        address,
        birthDate: birthDate ? new Date(birthDate) : undefined,
        role: 'member',
        isActive: true,
        joinDate: new Date(),
      });

      res.status(201).json(member);
    } catch (error) {
      console.error("Error creating member:", error);
      res.status(500).json({ message: "Failed to create member" });
    }
  });

  app.put('/api/members/:id/role', isAuthenticated, async (req, res) => {
    try {
      const { id } = req.params;
      const { role } = req.body;
      const updatedUser = await storage.updateUserRole(id, role);
      res.json(updatedUser);
    } catch (error) {
      console.error("Error updating user role:", error);
      res.status(500).json({ message: "Failed to update user role" });
    }
  });

  // Configure multer for Excel file upload
  const upload = multer({ storage: multer.memoryStorage() });

  app.post('/api/members/import', isAuthenticated, upload.single('file'), async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ message: "Nenhum arquivo enviado" });
      }

      const workbook = XLSX.read(req.file.buffer, { type: 'buffer' });
      const sheetName = workbook.SheetNames[0];
      const worksheet = workbook.Sheets[sheetName];
      const data = XLSX.utils.sheet_to_json(worksheet);

      const results = {
        created: 0,
        skipped: 0,
        errors: [] as string[],
      };

      for (const row of data as any[]) {
        try {
          const email = row['Email'] || row['email'] || row['E-mail'];
          const firstName = row['Nome'] || row['First Name'] || row['firstName'];
          const lastName = row['Sobrenome'] || row['Last Name'] || row['lastName'];
          const phone = row['Telefone'] || row['Phone'] || row['phone'];
          const address = row['Endereço'] || row['Endereco'] || row['Address'] || row['address'];
          const birthDate = row['Data de Nascimento'] || row['Birth Date'] || row['birthDate'];

          if (!firstName || !lastName || !email) {
            results.errors.push(`Linha ${data.indexOf(row) + 2}: Nome, sobrenome e email são obrigatórios`);
            continue;
          }

          const existingUser = await storage.getUserByEmail(email);
          if (existingUser) {
            results.skipped++;
            continue;
          }

          await storage.createUser({
            firstName,
            lastName,
            email,
            phone,
            address,
            birthDate: birthDate ? new Date(birthDate) : undefined,
            role: 'member',
            isActive: true,
            joinDate: new Date(),
          });

          results.created++;
        } catch (error) {
          results.errors.push(`Erro na linha ${data.indexOf(row) + 2}: ${error}`);
        }
      }

      res.json({
        message: `Importação concluída: ${results.created} criados, ${results.skipped} ignorados`,
        ...results,
      });
    } catch (error) {
      console.error("Error importing members:", error);
      res.status(500).json({ message: "Erro ao importar membros" });
    }
  });

  // Bulk create members
  app.post('/api/members/bulk', isAuthenticated, async (req, res) => {
    try {
      const { members } = req.body;

      if (!Array.isArray(members) || members.length === 0) {
        return res.status(400).json({ message: "Lista de membros inválida" });
      }

      const results = {
        created: 0,
        skipped: 0,
        errors: [] as string[],
      };

      for (const member of members) {
        try {
          const { firstName, lastName, email, phone, address, birthDate } = member;

          if (!firstName || !lastName || !email) {
            results.errors.push(`${email || 'Email não informado'}: Nome, sobrenome e email são obrigatórios`);
            continue;
          }

          const existingUser = await storage.getUserByEmail(email);
          if (existingUser) {
            results.skipped++;
            continue;
          }

          await storage.createUser({
            firstName,
            lastName,
            email,
            phone,
            address,
            birthDate: birthDate ? new Date(birthDate) : undefined,
            role: 'member',
            isActive: true,
            joinDate: new Date(),
          });

          results.created++;
        } catch (error) {
          results.errors.push(`${member.email}: ${error}`);
        }
      }

      res.json({
        message: `Criação em lote concluída: ${results.created} criados, ${results.skipped} ignorados`,
        ...results,
      });
    } catch (error) {
      console.error("Error bulk creating members:", error);
      res.status(500).json({ message: "Erro ao criar membros em lote" });
    }
  });

  // Groups API
  app.get('/api/groups', isAuthenticated, async (req, res) => {
    try {
      const groups = await storage.getAllGroups();
      res.json(groups);
    } catch (error) {
      console.error("Error fetching groups:", error);
      res.status(500).json({ message: "Failed to fetch groups" });
    }
  });

  app.post('/api/groups', isAuthenticated, async (req, res) => {
    try {
      const group = await storage.createGroup({
        ...req.body,
        createdBy: req.user.id,
      });
      res.json(group);
    } catch (error) {
      console.error("Error creating group:", error);
      res.status(500).json({ message: "Failed to create group" });
    }
  });

  // Financial API
  app.get('/api/transactions', isAuthenticated, async (req, res) => {
    try {
      const transactions = await storage.getAllTransactions();
      res.json(transactions);
    } catch (error) {
      console.error("Error fetching transactions:", error);
      res.status(500).json({ message: "Failed to fetch transactions" });
    }
  });

  app.post('/api/transactions', isAuthenticated, async (req, res) => {
    try {
      const transaction = await storage.createTransaction({
        ...req.body,
        userId: req.user.id,
      });
      res.json(transaction);
    } catch (error) {
      console.error("Error creating transaction:", error);
      res.status(500).json({ message: "Failed to create transaction" });
    }
  });

  // Events API
  app.get('/api/events', async (req, res) => {
    try {
      const events = await storage.getAllEvents();
      res.json(events);
    } catch (error) {
      console.error("Error fetching events:", error);
      res.status(500).json({ message: "Failed to fetch events" });
    }
  });

  app.post('/api/events', isAuthenticated, async (req, res) => {
    try {
      // Clean up optional fields
      const cleanedBody = {
        ...req.body,
        maxAttendees: req.body.maxAttendees !== undefined && req.body.maxAttendees !== "" && req.body.maxAttendees !== null ? req.body.maxAttendees : undefined,
        price: req.body.price !== undefined && req.body.price !== "" && req.body.price !== null ? req.body.price : undefined,
        endDate: req.body.endDate !== undefined && req.body.endDate !== "" && req.body.endDate !== null ? req.body.endDate : undefined,
        location: req.body.location !== undefined && req.body.location !== "" && req.body.location !== null ? req.body.location : undefined,
        bannerUrl: req.body.bannerUrl !== undefined && req.body.bannerUrl !== "" && req.body.bannerUrl !== null ? req.body.bannerUrl : undefined,
        description: req.body.description !== undefined && req.body.description !== "" && req.body.description !== null ? req.body.description : undefined,
        createdBy: req.user.id,
      };

      // Validate requiresPayment -> price requirement
      if (cleanedBody.requiresPayment && !cleanedBody.price) {
        return res.status(400).json({ message: "Price is required for paid events" });
      }

      const event = await storage.createEvent(cleanedBody);
      res.json(event);
    } catch (error) {
      console.error("Error creating event:", error);
      res.status(500).json({ message: "Failed to create event" });
    }
  });

  app.put('/api/events/:id', isAuthenticated, async (req, res) => {
    try {
      const { id } = req.params;
      // Clean up optional fields
      const cleanedBody = {
        ...req.body,
        maxAttendees: req.body.maxAttendees !== undefined && req.body.maxAttendees !== "" && req.body.maxAttendees !== null ? req.body.maxAttendees : undefined,
        price: req.body.price !== undefined && req.body.price !== "" && req.body.price !== null ? req.body.price : undefined,
        endDate: req.body.endDate !== undefined && req.body.endDate !== "" && req.body.endDate !== null ? req.body.endDate : undefined,
        location: req.body.location !== undefined && req.body.location !== "" && req.body.location !== null ? req.body.location : undefined,
        bannerUrl: req.body.bannerUrl !== undefined && req.body.bannerUrl !== "" && req.body.bannerUrl !== null ? req.body.bannerUrl : undefined,
        description: req.body.description !== undefined && req.body.description !== "" && req.body.description !== null ? req.body.description : undefined,
      };

      // Validate requiresPayment -> price requirement
      if (cleanedBody.requiresPayment && !cleanedBody.price) {
        return res.status(400).json({ message: "Price is required for paid events" });
      }

      const event = await storage.updateEvent(id, cleanedBody);
      res.json(event);
    } catch (error) {
      console.error("Error updating event:", error);
      res.status(500).json({ message: "Failed to update event" });
    }
  });

  app.get('/api/events/:id/registrations', isAuthenticated, async (req, res) => {
    try {
      const { id } = req.params;
      const registrations = await storage.getEventRegistrations(id);
      res.json(registrations);
    } catch (error) {
      console.error("Error fetching event registrations:", error);
      res.status(500).json({ message: "Failed to fetch event registrations" });
    }
  });

  app.post('/api/events/:id/checkin', isAuthenticated, async (req, res) => {
    try {
      const { registrationId } = req.body;
      const registration = await storage.checkInRegistration(registrationId);
      res.json(registration);
    } catch (error) {
      console.error("Error checking in registration:", error);
      res.status(500).json({ message: "Failed to check in registration" });
    }
  });

  // Teaching API
  app.get('/api/teachings', isAuthenticated, async (req, res) => {
    try {
      const teachings = await storage.getAllTeachings();
      res.json(teachings);
    } catch (error) {
      console.error("Error fetching teachings:", error);
      res.status(500).json({ message: "Failed to fetch teachings" });
    }
  });

  app.post('/api/teachings', isAuthenticated, async (req, res) => {
    try {
      const teaching = await storage.createTeaching({
        ...req.body,
        createdBy: req.user.id,
      });
      res.json(teaching);
    } catch (error) {
      console.error("Error creating teaching:", error);
      res.status(500).json({ message: "Failed to create teaching" });
    }
  });

  app.put('/api/teachings/:id', isAuthenticated, async (req, res) => {
    try {
      const { id } = req.params;
      const teaching = await storage.updateTeaching(id, req.body);
      res.json(teaching);
    } catch (error) {
      console.error("Error updating teaching:", error);
      res.status(500).json({ message: "Failed to update teaching" });
    }
  });

  app.delete('/api/teachings/:id', isAuthenticated, async (req, res) => {
    try {
      const { id } = req.params;
      await storage.deleteTeaching(id);
      res.json({ success: true });
    } catch (error) {
      console.error("Error deleting teaching:", error);
      res.status(500).json({ message: "Failed to delete teaching" });
    }
  });

  // Media API
  app.get('/api/media', async (req, res) => {
    try {
      const { public_only } = req.query;
      const media = public_only ? 
        await storage.getPublicMediaItems() : 
        await storage.getAllMediaItems();
      res.json(media);
    } catch (error) {
      console.error("Error fetching media:", error);
      res.status(500).json({ message: "Failed to fetch media" });
    }
  });

  // Announcements API
  app.get('/api/announcements', async (req, res) => {
    try {
      const { public_only } = req.query;
      const announcements = public_only ? 
        await storage.getPublicAnnouncements() : 
        await storage.getAllAnnouncements();
      res.json(announcements);
    } catch (error) {
      console.error("Error fetching announcements:", error);
      res.status(500).json({ message: "Failed to fetch announcements" });
    }
  });

  app.post('/api/announcements', isAuthenticated, async (req, res) => {
    try {
      const announcement = await storage.createAnnouncement({
        ...req.body,
        createdBy: req.user.id,
      });
      res.json(announcement);
    } catch (error) {
      console.error("Error creating announcement:", error);
      res.status(500).json({ message: "Failed to create announcement" });
    }
  });

  // System Settings API
  app.get('/api/settings', isAuthenticated, async (req, res) => {
    try {
      // Only admins can view settings
      const user = await storage.getUser(req.user.id);
      if (user?.role !== 'admin') {
        return res.status(403).json({ message: "Access denied. Admin role required." });
      }
      
      const settings = await storage.getAllSystemSettings();
      res.json(settings);
    } catch (error) {
      console.error("Error fetching settings:", error);
      res.status(500).json({ message: "Failed to fetch settings" });
    }
  });

  app.put('/api/settings', isAuthenticated, async (req, res) => {
    try {
      // Only admins can update settings
      const user = await storage.getUser(req.user.id);
      if (user?.role !== 'admin') {
        return res.status(403).json({ message: "Access denied. Admin role required." });
      }
      
      const { sendgridApiKey } = req.body;
      const userId = req.user.id;
      
      // Update or create each setting
      const updates = [];
      
      if (sendgridApiKey) {
        updates.push(storage.upsertSystemSetting({
          settingKey: 'sendgrid_api_key',
          settingValue: sendgridApiKey,
          description: 'SendGrid API Key for email notifications',
          isEncrypted: true,
          updatedBy: userId,
        }));
      }
      
      
      await Promise.all(updates);
      
      res.json({ message: "Settings updated successfully" });
    } catch (error) {
      console.error("Error updating settings:", error);
      res.status(500).json({ message: "Failed to update settings" });
    }
  });

  // Ministry management routes
  // Get all ministries
  app.get('/api/ministries', async (req, res) => {
    try {
      const activeMinistries = await db
        .select()
        .from(ministries)
        .where(eq(ministries.isActive, true));
      
      res.json(activeMinistries);
    } catch (error) {
      console.error("Error fetching ministries:", error);
      res.status(500).json({ message: "Failed to fetch ministries" });
    }
  });

  // Get all ministries (admin only - includes inactive)
  app.get('/api/admin/ministries', isAuthenticated, async (req, res) => {
    try {
      const user = await storage.getUser(req.user.id);
      if (!user || !['admin', 'leader'].includes(user.role || '')) {
        return res.status(403).json({ message: "Access denied. Admin or leader role required." });
      }

      const allMinistries = await db.select().from(ministries);
      res.json(allMinistries);
    } catch (error) {
      console.error("Error fetching all ministries:", error);
      res.status(500).json({ message: "Failed to fetch ministries" });
    }
  });

  // News and Announcements validation schema
  const insertNewsSchema = createInsertSchema(news, {
    title: z.string().min(1, "Título é obrigatório"),
    content: z.string().min(1, "Conteúdo é obrigatório"),
    type: z.enum(["news", "announcement"], { required_error: "Tipo é obrigatório" }),
  }).omit({
    id: true,
    authorId: true,
    createdAt: true,
    updatedAt: true,
    publishedAt: true,
  });

  // Get all news and announcements (public)
  app.get('/api/news', async (req, res) => {
    try {
      const allNews = await db
        .select({
          id: news.id,
          title: news.title,
          content: news.content,
          type: news.type,
          isActive: news.isActive,
          publishedAt: news.publishedAt,
        })
        .from(news)
        .where(eq(news.isActive, true))
        .orderBy(news.publishedAt);
      
      res.json(allNews);
    } catch (error) {
      console.error("Error fetching news:", error);
      res.status(500).json({ message: "Failed to fetch news" });
    }
  });

  // Create news/announcement (leaders only)
  app.post('/api/news', isAuthenticated, async (req, res) => {
    try {
      const user = await storage.getUser(req.user.id);
      if (!user || !['admin', 'leader'].includes(user.role || '')) {
        return res.status(403).json({ message: "Access denied. Admin or leader role required." });
      }

      const validatedData = insertNewsSchema.parse(req.body);
      const [newNews] = await db
        .insert(news)
        .values({
          ...validatedData,
          authorId: user.id,
        })
        .returning();

      res.status(201).json(newNews);
    } catch (error) {
      console.error("Error creating news:", error);
      if (error.name === 'ZodError') {
        return res.status(400).json({ message: "Invalid data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to create news" });
    }
  });

  // Update news/announcement (leaders only)
  app.put('/api/news/:id', isAuthenticated, async (req, res) => {
    try {
      const user = await storage.getUser(req.user.id);
      if (!user || !['admin', 'leader'].includes(user.role || '')) {
        return res.status(403).json({ message: "Access denied. Admin or leader role required." });
      }

      const validatedData = insertNewsSchema.parse(req.body);
      const [updatedNews] = await db
        .update(news)
        .set({
          ...validatedData,
          updatedAt: new Date(),
        })
        .where(eq(news.id, req.params.id))
        .returning();

      if (!updatedNews) {
        return res.status(404).json({ message: "News not found" });
      }

      res.json(updatedNews);
    } catch (error) {
      console.error("Error updating news:", error);
      if (error.name === 'ZodError') {
        return res.status(400).json({ message: "Invalid data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to update news" });
    }
  });

  // Delete news/announcement (leaders only)
  app.delete('/api/news/:id', isAuthenticated, async (req, res) => {
    try {
      const user = await storage.getUser(req.user.id);
      if (!user || !['admin', 'leader'].includes(user.role || '')) {
        return res.status(403).json({ message: "Access denied. Admin or leader role required." });
      }

      const [deletedNews] = await db
        .delete(news)
        .where(eq(news.id, req.params.id))
        .returning();

      if (!deletedNews) {
        return res.status(404).json({ message: "News not found" });
      }

      res.json({ message: "News deleted successfully" });
    } catch (error) {
      console.error("Error deleting news:", error);
      res.status(500).json({ message: "Failed to delete news" });
    }
  });

  // Seed initial ministries (temporary route)
  app.post('/api/seed-ministries', async (req, res) => {
    try {
      const initialMinistries = [
        {
          title: "Abba Christian Academy",
          description: "Academia cristã com ensino bíblico e formação educacional",
          coordinator: "Pr. Eduardo Ladoano",
          contact: "",
          category: "Educação",
          icon: "BookOpen"
        },
        {
          title: "Ação Social",
          description: "Ministério dedicado ao apoio e assistência às famílias necessitadas",
          coordinator: "Priscila",
          contact: "Contato pendente",
          category: "Social",
          icon: "Heart"
        },
        {
          title: "Batismo",
          description: "Preparação e realização dos batismos na igreja",
          coordinator: "Gustavo",
          contact: "gustavobatista@hotmail.com | (857) 399-1371",
          category: "Cerimônias",
          icon: "Users"
        },
        {
          title: "Casais",
          description: "Ministério familiar com foco no fortalecimento dos relacionamentos matrimoniais",
          coordinator: "Pr. Eduardo Ramos e Pra. Renata",
          contact: "eduardoramos@gmail.com | (571) 338-7075",
          category: "Familiar",
          icon: "Heart"
        },
        {
          title: "Consolidação",
          description: "Ministério de acompanhamento e integração de novos convertidos",
          coordinator: "Pr. Eberval",
          contact: "ebervalma@hotmail.com | (571) 338-7075",
          category: "Discipulado",
          icon: "Users"
        },
        {
          title: "Crianças",
          description: "Ministério infantil com ensino bíblico adaptado para crianças",
          coordinator: "Marta e Ricardo Martins",
          contact: "martarmg@gmail.com | (561) 674-5596",
          category: "Faixa Etária",
          icon: "Heart"
        },
        {
          title: "Diáconos",
          description: "Ministério de serviço e apoio às atividades da igreja",
          coordinator: "Leonardo e Juliana",
          contact: "",
          category: "Liderança",
          icon: "Users"
        },
        {
          title: "Diretor de Música e Arte",
          description: "Coordenação musical e artística dos cultos e eventos",
          coordinator: "Gilmar",
          contact: "gilmarsemama@gmail.com | (561) 523-9905",
          category: "Arte",
          icon: "Music"
        },
        {
          title: "Evangelismo e Discipulado",
          description: "Ministério focado na evangelização e crescimento espiritual",
          coordinator: "Pastor José Soares",
          contact: "bostonjsl@hotmail.com | (617) 606-2916",
          category: "Evangelismo",
          icon: "Users"
        },
        {
          title: "Homens",
          description: "Ministério masculino com foco no crescimento espiritual dos homens",
          coordinator: "Pr. Rúben",
          contact: "nossacasita2@hotmail.com | (954) 663-7690",
          category: "Específico",
          icon: "Users"
        },
        {
          title: "Jovens",
          description: "Ministério jovem com atividades e discipulado específico para adolescentes e jovens",
          coordinator: "Judson",
          contact: "Judsonmt@yahoo.com.br | (516) 263-4878",
          category: "Faixa Etária",
          icon: "Users"
        },
        {
          title: "Junta Diaconal e Recepção",
          description: "Recepção e acolhimento dos membros e visitantes",
          coordinator: "Pr. Paulo e Carla",
          contact: "wanessalula@hotmail.com | (781) 521-2171",
          category: "Acolhimento",
          icon: "Heart"
        },
        {
          title: "Mídia Social e Fotografia",
          description: "Gestão das redes sociais, comunicação digital e registro fotográfico dos eventos",
          coordinator: "Zal e Patrícia",
          contact: "zal_dantas28@hotmail.com | (561)350-2372 / patriciafarina@live.com | (954) 734-3427",
          category: "Comunicação",
          icon: "Globe"
        },
        {
          title: "Missões",
          description: "Ministério missionário para alcançar outras nações",
          coordinator: "Pr. Clésio e Vânia",
          contact: "cleciocosta57@yahoo.com.br | (781) 710-9795",
          category: "Missões",
          icon: "Globe"
        },
        {
          title: "Mulheres",
          description: "Ministério feminino com foco no crescimento espiritual das mulheres",
          coordinator: "Pra. Gisele",
          contact: "giseleoliveira@hotmail.com | (857) 888-5814",
          category: "Específico",
          icon: "Heart"
        },
        {
          title: "Oração e Intercessão",
          description: "Ministério de oração e intercessão pela igreja e pela comunidade",
          coordinator: "Pr. Jeozadaque e Pra. Rose",
          contact: "jeozadaquerj@gmail.com | (561) 257-7663",
          category: "Oração",
          icon: "Heart"
        },
        {
          title: "Produção Audiovisual",
          description: "Produção de conteúdo audiovisual para transmissões e eventos",
          coordinator: "Coordenação pendente",
          contact: "Em processo de definição",
          category: "Mídia",
          icon: "Video"
        },
        {
          title: "Teatro",
          description: "Ministério de artes cênicas e apresentações teatrais",
          coordinator: "Kathleen Benevides",
          contact: "kathleenbb@hotmail.com | (954) 829-6058",
          category: "Arte",
          icon: "Users"
        }
      ];

      // Insert all ministries
      const insertedMinistries = await db
        .insert(ministries)
        .values(initialMinistries)
        .returning();

      res.status(201).json({
        message: `${insertedMinistries.length} ministérios inseridos com sucesso!`,
        ministries: insertedMinistries
      });
    } catch (error) {
      console.error("Error seeding ministries:", error);
      res.status(500).json({ message: "Failed to seed ministries" });
    }
  });

  // Create new ministry
  app.post('/api/ministries', isAuthenticated, async (req, res) => {
    try {
      const user = await storage.getUser(req.user.id);
      if (!user || !['admin', 'leader'].includes(user.role || '')) {
        return res.status(403).json({ message: "Access denied. Admin or leader role required." });
      }

      const validatedData = insertMinistrySchema.parse(req.body);
      
      const [newMinistry] = await db
        .insert(ministries)
        .values(validatedData)
        .returning();
      
      res.status(201).json(newMinistry);
    } catch (error: any) {
      console.error("Error creating ministry:", error);
      if (error.name === 'ZodError') {
        return res.status(400).json({ 
          message: "Dados inválidos", 
          errors: error.errors 
        });
      }
      res.status(500).json({ message: "Failed to create ministry" });
    }
  });

  // Update ministry
  app.put('/api/ministries/:id', isAuthenticated, async (req, res) => {
    try {
      const user = await storage.getUser(req.user.id);
      if (!user || !['admin', 'leader'].includes(user.role || '')) {
        return res.status(403).json({ message: "Access denied. Admin or leader role required." });
      }

      const { id } = req.params;
      const validatedData = insertMinistrySchema.parse(req.body);
      
      const [updatedMinistry] = await db
        .update(ministries)
        .set({ ...validatedData, updatedAt: new Date() })
        .where(eq(ministries.id, id))
        .returning();
      
      if (!updatedMinistry) {
        return res.status(404).json({ message: "Ministry not found" });
      }
      
      res.json(updatedMinistry);
    } catch (error: any) {
      console.error("Error updating ministry:", error);
      if (error.name === 'ZodError') {
        return res.status(400).json({ 
          message: "Dados inválidos", 
          errors: error.errors 
        });
      }
      res.status(500).json({ message: "Failed to update ministry" });
    }
  });

  // Delete ministry (soft delete)
  app.delete('/api/ministries/:id', isAuthenticated, async (req, res) => {
    try {
      const user = await storage.getUser(req.user.id);
      if (user?.role !== 'admin') {
        return res.status(403).json({ message: "Access denied. Admin role required." });
      }

      const { id } = req.params;
      
      const [deletedMinistry] = await db
        .update(ministries)
        .set({ isActive: false, updatedAt: new Date() })
        .where(eq(ministries.id, id))
        .returning();
      
      if (!deletedMinistry) {
        return res.status(404).json({ message: "Ministry not found" });
      }
      
      res.json({ message: "Ministry deactivated successfully" });
    } catch (error) {
      console.error("Error deleting ministry:", error);
      res.status(500).json({ message: "Failed to delete ministry" });
    }
  });

  // ========== MINISTRY CATEGORIES ROUTES ==========
  
  // Get all ministry categories
  app.get('/api/ministry-categories', isAuthenticated, async (req, res) => {
    try {
      const { ministryCategories } = await import("@shared/schema");
      const categories = await db.select().from(ministryCategories);
      res.json(categories);
    } catch (error) {
      console.error("Error fetching ministry categories:", error);
      res.status(500).json({ message: "Failed to fetch ministry categories" });
    }
  });

  // Create ministry category
  app.post('/api/ministry-categories', isAuthenticated, async (req, res) => {
    try {
      const user = await storage.getUser(req.user.id);
      if (user?.role !== 'admin') {
        return res.status(403).json({ message: "Access denied. Admin role required." });
      }

      const { ministryCategories, insertMinistryCategorySchema } = await import("@shared/schema");
      const validatedData = insertMinistryCategorySchema.parse(req.body);
      
      const [newCategory] = await db
        .insert(ministryCategories)
        .values(validatedData)
        .returning();
      
      res.status(201).json(newCategory);
    } catch (error: any) {
      console.error("Error creating ministry category:", error);
      if (error.code === '23505') { // Unique constraint violation
        return res.status(400).json({ message: "Esta categoria já existe" });
      }
      if (error.name === 'ZodError') {
        return res.status(400).json({ 
          message: "Dados inválidos", 
          errors: error.errors 
        });
      }
      res.status(500).json({ message: "Failed to create ministry category" });
    }
  });

  // Update ministry category
  app.put('/api/ministry-categories/:id', isAuthenticated, async (req, res) => {
    try {
      const user = await storage.getUser(req.user.id);
      if (user?.role !== 'admin') {
        return res.status(403).json({ message: "Access denied. Admin role required." });
      }

      const { id } = req.params;
      const { ministryCategories, insertMinistryCategorySchema } = await import("@shared/schema");
      const validatedData = insertMinistryCategorySchema.parse(req.body);
      
      const [updatedCategory] = await db
        .update(ministryCategories)
        .set(validatedData)
        .where(eq(ministryCategories.id, id))
        .returning();
      
      if (!updatedCategory) {
        return res.status(404).json({ message: "Category not found" });
      }
      
      res.json(updatedCategory);
    } catch (error: any) {
      console.error("Error updating ministry category:", error);
      if (error.code === '23505') {
        return res.status(400).json({ message: "Esta categoria já existe" });
      }
      if (error.name === 'ZodError') {
        return res.status(400).json({ 
          message: "Dados inválidos", 
          errors: error.errors 
        });
      }
      res.status(500).json({ message: "Failed to update ministry category" });
    }
  });

  // Delete ministry category
  app.delete('/api/ministry-categories/:id', isAuthenticated, async (req, res) => {
    try {
      const user = await storage.getUser(req.user.id);
      if (user?.role !== 'admin') {
        return res.status(403).json({ message: "Access denied. Admin role required." });
      }

      const { id } = req.params;
      const { ministryCategories } = await import("@shared/schema");
      
      const [deletedCategory] = await db
        .delete(ministryCategories)
        .where(eq(ministryCategories.id, id))
        .returning();
      
      if (!deletedCategory) {
        return res.status(404).json({ message: "Category not found" });
      }
      
      res.json({ message: "Category deleted successfully" });
    } catch (error) {
      console.error("Error deleting ministry category:", error);
      res.status(500).json({ message: "Failed to delete ministry category" });
    }
  });

  // ========== FINANCIAL ROUTES ==========
  
  // Financial summary (admin/financial only)
  app.get('/api/financial/summary', isAuthenticated, async (req, res) => {
    try {
      const user = await storage.getUser(req.user.id);
      if (!user || !['admin', 'financial'].includes(user.role || '')) {
        return res.status(403).json({ message: "Access denied. Admin or financial role required." });
      }

      const currentDate = new Date();
      const currentMonth = currentDate.getMonth() + 1;
      const currentYear = currentDate.getFullYear();

      const financialSummary = await storage.getFinancialSummary(currentMonth, currentYear);

      res.json({
        monthlyRevenue: financialSummary.totalIncome,
        monthlyExpenses: financialSummary.totalExpenses,
        balance: financialSummary.balance,
      });
    } catch (error) {
      console.error("Error fetching financial summary:", error);
      res.status(500).json({ message: "Failed to fetch financial summary" });
    }
  });

  // ========== SEMINARY ROUTES ==========
  
  // Get all seminary students
  app.get('/api/seminary/students', isAuthenticated, async (req, res) => {
    try {
      const user = await storage.getUser(req.user.id);
      if (!user || !['admin', 'leader'].includes(user.role || '')) {
        return res.status(403).json({ message: "Access denied" });
      }
      const students = await storage.getAllSeminaryStudents();
      res.json(students);
    } catch (error) {
      console.error("Error fetching seminary students:", error);
      res.status(500).json({ message: "Failed to fetch students" });
    }
  });

  // Create seminary student
  app.post('/api/seminary/students', isAuthenticated, async (req, res) => {
    try {
      const user = await storage.getUser(req.user.id);
      if (!user || !['admin', 'leader'].includes(user.role || '')) {
        return res.status(403).json({ message: "Access denied" });
      }
      const student = await storage.createSeminaryStudent(req.body);
      res.json(student);
    } catch (error) {
      console.error("Error creating seminary student:", error);
      res.status(500).json({ message: "Failed to create student" });
    }
  });

  // Update seminary student
  app.put('/api/seminary/students/:id', isAuthenticated, async (req, res) => {
    try {
      const user = await storage.getUser(req.user.id);
      if (!user || !['admin', 'leader'].includes(user.role || '')) {
        return res.status(403).json({ message: "Access denied" });
      }
      const student = await storage.updateSeminaryStudent(req.params.id, req.body);
      res.json(student);
    } catch (error) {
      console.error("Error updating seminary student:", error);
      res.status(500).json({ message: "Failed to update student" });
    }
  });

  // Delete seminary student
  app.delete('/api/seminary/students/:id', isAuthenticated, async (req, res) => {
    try {
      const user = await storage.getUser(req.user.id);
      if (user?.role !== 'admin') {
        return res.status(403).json({ message: "Admin access required" });
      }
      await storage.deleteSeminaryStudent(req.params.id);
      res.json({ message: "Student deleted successfully" });
    } catch (error) {
      console.error("Error deleting seminary student:", error);
      res.status(500).json({ message: "Failed to delete student" });
    }
  });

  // Get all seminary classes
  app.get('/api/seminary/classes', isAuthenticated, async (req, res) => {
    try {
      const user = await storage.getUser(req.user.id);
      if (!user || !['admin', 'leader'].includes(user.role || '')) {
        return res.status(403).json({ message: "Access denied" });
      }
      const classes = await storage.getAllSeminaryClasses();
      res.json(classes);
    } catch (error) {
      console.error("Error fetching seminary classes:", error);
      res.status(500).json({ message: "Failed to fetch classes" });
    }
  });

  // Create seminary class
  app.post('/api/seminary/classes', isAuthenticated, async (req, res) => {
    try {
      const user = await storage.getUser(req.user.id);
      if (!user || !['admin', 'leader'].includes(user.role || '')) {
        return res.status(403).json({ message: "Access denied" });
      }
      const semClass = await storage.createSeminaryClass(req.body);
      res.json(semClass);
    } catch (error) {
      console.error("Error creating seminary class:", error);
      res.status(500).json({ message: "Failed to create class" });
    }
  });

  // Get all seminary subjects
  app.get('/api/seminary/subjects', isAuthenticated, async (req, res) => {
    try {
      const user = await storage.getUser(req.user.id);
      if (!user || !['admin', 'leader'].includes(user.role || '')) {
        return res.status(403).json({ message: "Access denied" });
      }
      const subjects = await storage.getAllSeminarySubjects();
      res.json(subjects);
    } catch (error) {
      console.error("Error fetching seminary subjects:", error);
      res.status(500).json({ message: "Failed to fetch subjects" });
    }
  });

  // Create seminary subject
  app.post('/api/seminary/subjects', isAuthenticated, async (req, res) => {
    try {
      const user = await storage.getUser(req.user.id);
      if (!user || !['admin', 'leader'].includes(user.role || '')) {
        return res.status(403).json({ message: "Access denied" });
      }
      const subject = await storage.createSeminarySubject(req.body);
      res.json(subject);
    } catch (error) {
      console.error("Error creating seminary subject:", error);
      res.status(500).json({ message: "Failed to create subject" });
    }
  });

  // Get seminary grades by enrollment
  app.get('/api/seminary/grades/enrollment/:enrollmentId', isAuthenticated, async (req, res) => {
    try {
      const user = await storage.getUser(req.user.id);
      if (!user || !['admin', 'leader'].includes(user.role || '')) {
        return res.status(403).json({ message: "Access denied" });
      }
      const grades = await storage.getSeminaryGradesByEnrollment(req.params.enrollmentId);
      res.json(grades);
    } catch (error) {
      console.error("Error fetching seminary grades:", error);
      res.status(500).json({ message: "Failed to fetch grades" });
    }
  });

  // Create seminary grade
  app.post('/api/seminary/grades', isAuthenticated, async (req, res) => {
    try {
      const user = await storage.getUser(req.user.id);
      if (!user || !['admin', 'leader'].includes(user.role || '')) {
        return res.status(403).json({ message: "Access denied" });
      }
      const grade = await storage.createSeminaryGrade({
        ...req.body,
        registeredBy: user.id
      });
      res.json(grade);
    } catch (error) {
      console.error("Error creating seminary grade:", error);
      res.status(500).json({ message: "Failed to create grade" });
    }
  });

  // Get seminary attendance by enrollment
  app.get('/api/seminary/attendance/enrollment/:enrollmentId', isAuthenticated, async (req, res) => {
    try {
      const user = await storage.getUser(req.user.id);
      if (!user || !['admin', 'leader'].includes(user.role || '')) {
        return res.status(403).json({ message: "Access denied" });
      }
      const attendance = await storage.getSeminaryAttendanceByEnrollment(req.params.enrollmentId);
      res.json(attendance);
    } catch (error) {
      console.error("Error fetching seminary attendance:", error);
      res.status(500).json({ message: "Failed to fetch attendance" });
    }
  });

  // Create seminary attendance
  app.post('/api/seminary/attendance', isAuthenticated, async (req, res) => {
    try {
      const user = await storage.getUser(req.user.id);
      if (!user || !['admin', 'leader'].includes(user.role || '')) {
        return res.status(403).json({ message: "Access denied" });
      }
      const attendance = await storage.createSeminaryAttendance({
        ...req.body,
        registeredBy: user.id
      });
      res.json(attendance);
    } catch (error) {
      console.error("Error creating seminary attendance:", error);
      res.status(500).json({ message: "Failed to create attendance" });
    }
  });

  // Get seminary enrollments by student
  app.get('/api/seminary/enrollments/student/:studentId', isAuthenticated, async (req, res) => {
    try {
      const user = await storage.getUser(req.user.id);
      if (!user || !['admin', 'leader'].includes(user.role || '')) {
        return res.status(403).json({ message: "Access denied" });
      }
      const enrollments = await storage.getSeminaryEnrollmentsByStudent(req.params.studentId);
      res.json(enrollments);
    } catch (error) {
      console.error("Error fetching seminary enrollments:", error);
      res.status(500).json({ message: "Failed to fetch enrollments" });
    }
  });

  // Create seminary enrollment
  app.post('/api/seminary/enrollments', isAuthenticated, async (req, res) => {
    try {
      const user = await storage.getUser(req.user.id);
      if (!user || !['admin', 'leader'].includes(user.role || '')) {
        return res.status(403).json({ message: "Access denied" });
      }
      
      // Validate request body with Zod schema
      const { insertSeminarySubjectEnrollmentSchema } = await import("@shared/schema");
      const validatedData = insertSeminarySubjectEnrollmentSchema.parse(req.body);
      
      const enrollment = await storage.createSeminaryEnrollment(validatedData);
      res.json(enrollment);
    } catch (error: any) {
      console.error("Error creating seminary enrollment:", error);
      if (error.name === 'ZodError') {
        return res.status(400).json({ 
          message: "Dados inválidos", 
          errors: error.errors 
        });
      }
      res.status(500).json({ message: "Failed to create enrollment" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
