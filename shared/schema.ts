import { sql } from 'drizzle-orm';
import {
  index,
  jsonb,
  pgTable,
  timestamp,
  varchar,
  text,
  integer,
  decimal,
  boolean,
  pgEnum
} from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";
import { relations } from "drizzle-orm";

// Session storage table (required for Replit Auth)
export const sessions = pgTable(
  "sessions",
  {
    sid: varchar("sid").primaryKey(),
    sess: jsonb("sess").notNull(),
    expire: timestamp("expire").notNull(),
  },
  (table) => [index("IDX_session_expire").on(table.expire)],
);

// User roles enum
export const userRoleEnum = pgEnum('user_role', ['admin', 'financial', 'secretary', 'media', 'youth', 'member']);

// User storage table
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: varchar("email").unique().notNull(),
  password: varchar("password"),
  firstName: varchar("first_name"),
  lastName: varchar("last_name"),
  profileImageUrl: varchar("profile_image_url"),
  role: userRoleEnum("role").default('member'),
  phone: varchar("phone"),
  address: text("address"),
  birthDate: timestamp("birth_date"),
  joinDate: timestamp("join_date").defaultNow(),
  isActive: boolean("is_active").default(true),
  stripeCustomerId: varchar("stripe_customer_id"),
  stripeSubscriptionId: varchar("stripe_subscription_id"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Groups/Cells table
export const groups = pgTable("groups", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: varchar("name").notNull(),
  description: text("description"),
  category: varchar("category"),
  leaderId: varchar("leader_id").references(() => users.id),
  assistantLeaderId: varchar("assistant_leader_id").references(() => users.id),
  location: text("location"),
  meetingDay: varchar("meeting_day"),
  meetingTime: varchar("meeting_time"),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Group members junction table
export const groupMembers = pgTable("group_members", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  groupId: varchar("group_id").references(() => groups.id),
  userId: varchar("user_id").references(() => users.id),
  joinedAt: timestamp("joined_at").defaultNow(),
});

// Financial categories
export const financialCategories = pgTable("financial_categories", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: varchar("name").notNull(),
  type: varchar("type").notNull(), // 'income' or 'expense'
  color: varchar("color"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Financial transactions
export const transactions = pgTable("transactions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  description: varchar("description").notNull(),
  amount: decimal("amount", { precision: 10, scale: 2 }).notNull(),
  type: varchar("type").notNull(), // 'income' or 'expense'
  categoryId: varchar("category_id").references(() => financialCategories.id),
  userId: varchar("user_id").references(() => users.id), // who made the transaction
  transactionDate: timestamp("transaction_date").defaultNow(),
  notes: text("notes"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Status enum for approval workflow
export const approvalStatusEnum = pgEnum('approval_status', ['pending', 'approved', 'rejected']);

// Events table
export const events = pgTable("events", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: varchar("title").notNull(),
  description: text("description"),
  startDate: timestamp("start_date").notNull(),
  endDate: timestamp("end_date"),
  location: text("location"),
  isPublic: boolean("is_public").default(true),
  maxAttendees: integer("max_attendees"),
  price: decimal("price", { precision: 10, scale: 2 }),
  requiresPayment: boolean("requires_payment").default(false),
  stripeProductId: varchar("stripe_product_id"),
  stripePriceId: varchar("stripe_price_id"),
  bannerUrl: varchar("banner_url"),
  createdBy: varchar("created_by").references(() => users.id),
  approvalStatus: approvalStatusEnum("approval_status").default('approved'), // Default approved for media/admin
  approvedBy: varchar("approved_by").references(() => users.id),
  approvedAt: timestamp("approved_at"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Event tickets/registrations
export const eventRegistrations = pgTable("event_registrations", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  eventId: varchar("event_id").references(() => events.id),
  userId: varchar("user_id").references(() => users.id),
  stripePaymentIntentId: varchar("stripe_payment_intent_id"),
  qrCode: varchar("qr_code"),
  checkedIn: boolean("checked_in").default(false),
  checkedInAt: timestamp("checked_in_at"),
  registeredAt: timestamp("registered_at").defaultNow(),
});

// Teaching materials
export const teachings = pgTable("teachings", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: varchar("title").notNull(),
  description: text("description"),
  category: varchar("category"), // 'cells', 'children', 'adults', etc.
  fileUrl: varchar("file_url"),
  thumbnailUrl: varchar("thumbnail_url"),
  tags: text("tags").array(),
  createdBy: varchar("created_by").references(() => users.id),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Media gallery
export const mediaItems = pgTable("media_items", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: varchar("title").notNull(),
  description: text("description"),
  type: varchar("type").notNull(), // 'photo', 'video', 'document'
  url: varchar("url").notNull(),
  thumbnailUrl: varchar("thumbnail_url"),
  albumId: varchar("album_id"),
  uploadedBy: varchar("uploaded_by").references(() => users.id),
  isPublic: boolean("is_public").default(true),
  approvalStatus: approvalStatusEnum("approval_status").default('approved'),
  approvedBy: varchar("approved_by").references(() => users.id),
  approvedAt: timestamp("approved_at"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Media albums
export const mediaAlbums = pgTable("media_albums", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: varchar("name").notNull(),
  description: text("description"),
  coverImageUrl: varchar("cover_image_url"),
  isPublic: boolean("is_public").default(true),
  createdBy: varchar("created_by").references(() => users.id),
  createdAt: timestamp("created_at").defaultNow(),
});

// Announcements/Notice board
export const announcements = pgTable("announcements", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: varchar("title").notNull(),
  content: text("content").notNull(),
  isPublic: boolean("is_public").default(true),
  priority: varchar("priority").default('normal'), // 'high', 'normal', 'low'
  expiresAt: timestamp("expires_at"),
  createdBy: varchar("created_by").references(() => users.id),
  approvalStatus: approvalStatusEnum("approval_status").default('approved'),
  approvedBy: varchar("approved_by").references(() => users.id),
  approvedAt: timestamp("approved_at"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// System settings for API keys and configurations
export const systemSettings = pgTable("system_settings", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  settingKey: varchar("setting_key").notNull().unique(),
  settingValue: text("setting_value"),
  description: text("description"),
  isEncrypted: boolean("is_encrypted").default(true),
  updatedBy: varchar("updated_by").references(() => users.id),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Define relations
export const usersRelations = relations(users, ({ many, one }) => ({
  groupMemberships: many(groupMembers),
  ledGroups: many(groups, { relationName: "groupLeader" }),
  assistantLedGroups: many(groups, { relationName: "groupAssistantLeader" }),
  transactions: many(transactions),
  eventRegistrations: many(eventRegistrations),
  createdEvents: many(events),
  createdTeachings: many(teachings),
  uploadedMedia: many(mediaItems),
  createdAlbums: many(mediaAlbums),
  createdAnnouncements: many(announcements),
  createdNews: many(news),
}));

export const groupsRelations = relations(groups, ({ one, many }) => ({
  leader: one(users, {
    fields: [groups.leaderId],
    references: [users.id],
    relationName: "groupLeader",
  }),
  assistantLeader: one(users, {
    fields: [groups.assistantLeaderId],
    references: [users.id],
    relationName: "groupAssistantLeader",
  }),
  members: many(groupMembers),
}));

export const groupMembersRelations = relations(groupMembers, ({ one }) => ({
  group: one(groups, {
    fields: [groupMembers.groupId],
    references: [groups.id],
  }),
  user: one(users, {
    fields: [groupMembers.userId],
    references: [users.id],
  }),
}));

export const transactionsRelations = relations(transactions, ({ one }) => ({
  category: one(financialCategories, {
    fields: [transactions.categoryId],
    references: [financialCategories.id],
  }),
  user: one(users, {
    fields: [transactions.userId],
    references: [users.id],
  }),
}));

export const eventsRelations = relations(events, ({ one, many }) => ({
  creator: one(users, {
    fields: [events.createdBy],
    references: [users.id],
  }),
  registrations: many(eventRegistrations),
}));

export const eventRegistrationsRelations = relations(eventRegistrations, ({ one }) => ({
  event: one(events, {
    fields: [eventRegistrations.eventId],
    references: [events.id],
  }),
  user: one(users, {
    fields: [eventRegistrations.userId],
    references: [users.id],
  }),
}));

export const teachingsRelations = relations(teachings, ({ one }) => ({
  creator: one(users, {
    fields: [teachings.createdBy],
    references: [users.id],
  }),
}));

export const mediaItemsRelations = relations(mediaItems, ({ one }) => ({
  uploader: one(users, {
    fields: [mediaItems.uploadedBy],
    references: [users.id],
  }),
  album: one(mediaAlbums, {
    fields: [mediaItems.albumId],
    references: [mediaAlbums.id],
  }),
}));

export const mediaAlbumsRelations = relations(mediaAlbums, ({ one, many }) => ({
  creator: one(users, {
    fields: [mediaAlbums.createdBy],
    references: [users.id],
  }),
  items: many(mediaItems),
}));

export const announcementsRelations = relations(announcements, ({ one }) => ({
  creator: one(users, {
    fields: [announcements.createdBy],
    references: [users.id],
  }),
}));

// Insert schemas
export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertGroupSchema = createInsertSchema(groups).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertTransactionSchema = createInsertSchema(transactions).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertEventSchema = createInsertSchema(events).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertEventRegistrationSchema = createInsertSchema(eventRegistrations).omit({
  id: true,
  registeredAt: true,
});

export const insertTeachingSchema = createInsertSchema(teachings).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertMediaItemSchema = createInsertSchema(mediaItems).omit({
  id: true,
  createdAt: true,
});

export const insertAnnouncementSchema = createInsertSchema(announcements).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertSystemSettingSchema = createInsertSchema(systemSettings).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

// Type exports
export type UpsertUser = typeof users.$inferInsert;
export type User = typeof users.$inferSelect;

// News and Announcements table
export const news = pgTable("news", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: varchar("title").notNull(),
  content: text("content").notNull(),
  type: varchar("type", { enum: ["news", "announcement"] }).notNull(),
  authorId: varchar("author_id").references(() => users.id).notNull(),
  bannerUrl: varchar("banner_url"),
  expiryDate: timestamp("expiry_date"),
  isActive: boolean("is_active").default(true),
  approvalStatus: approvalStatusEnum("approval_status").default('approved'),
  approvedBy: varchar("approved_by").references(() => users.id),
  approvedAt: timestamp("approved_at"),
  publishedAt: timestamp("published_at").defaultNow(),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// News relations  
export const newsRelations = relations(news, ({ one }) => ({
  author: one(users, {
    fields: [news.authorId],
    references: [users.id],
  }),
}));

// News insert schema
export const insertNewsSchema = createInsertSchema(news, {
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

export type News = typeof news.$inferSelect;
export type InsertNews = typeof news.$inferInsert;

// Ministries table
export const ministries = pgTable("ministries", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: varchar("title").notNull(),
  description: varchar("description").notNull(),
  coordinator: varchar("coordinator").notNull(),
  contact: varchar("contact"),
  category: varchar("category").notNull(),
  icon: varchar("icon").notNull().default("Users"),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Ministry categories table
export const ministryCategories = pgTable("ministry_categories", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: varchar("name").notNull().unique(),
  createdAt: timestamp("created_at").defaultNow(),
});

// Seminary status enum
export const seminaryStatusEnum = pgEnum('seminary_status', ['active', 'graduated', 'dropped', 'suspended']);

// Seminary year level enum (Ano 1, Ano 2, Ano 3)
export const seminaryYearLevelEnum = pgEnum('seminary_year_level', ['year_1', 'year_2', 'year_3']);

// Seminary bimester enum
export const seminaryBimesterEnum = pgEnum('seminary_bimester', ['bim_1', 'bim_2', 'bim_3', 'bim_4']);

// Seminary students table
export const seminaryStudents = pgTable("seminary_students", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id), // Link to user if they're a church member
  fullName: varchar("full_name").notNull(),
  cpf: varchar("cpf"),
  email: varchar("email"),
  phone: varchar("phone"),
  enrollmentYear: integer("enrollment_year").notNull(), // Year they started
  currentYearLevel: seminaryYearLevelEnum("current_year_level").notNull().default('year_1'),
  status: seminaryStatusEnum("status").notNull().default('active'),
  notes: text("notes"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Seminary classes/turmas (specific classes for each year)
export const seminaryClasses = pgTable("seminary_classes", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: varchar("name").notNull(), // e.g., "Turma 2024 - Ano 1"
  yearLevel: seminaryYearLevelEnum("year_level").notNull(),
  year: integer("year").notNull(), // Academic year (2024, 2025, etc)
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Seminary subjects/disciplines
export const seminarySubjects = pgTable("seminary_subjects", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: varchar("name").notNull(),
  description: text("description"),
  yearLevel: seminaryYearLevelEnum("year_level").notNull(),
  workload: integer("workload"), // Hours
  professorId: varchar("professor_id").references(() => users.id),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Seminary enrollments (student enrollment in classes)
export const seminaryEnrollments = pgTable("seminary_enrollments", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  studentId: varchar("student_id").references(() => seminaryStudents.id),
  classId: varchar("class_id").references(() => seminaryClasses.id),
  enrolledAt: timestamp("enrolled_at").defaultNow(),
});

// Seminary subject enrollments (student enrollment in specific subjects)
export const seminarySubjectEnrollments = pgTable("seminary_subject_enrollments", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  studentId: varchar("student_id").references(() => seminaryStudents.id),
  subjectId: varchar("subject_id").references(() => seminarySubjects.id),
  classId: varchar("class_id").references(() => seminaryClasses.id),
  year: integer("year").notNull(), // Academic year
  enrolledAt: timestamp("enrolled_at").defaultNow(),
});

// Seminary grades (notas bimestrais)
export const seminaryGrades = pgTable("seminary_grades", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  enrollmentId: varchar("enrollment_id").references(() => seminarySubjectEnrollments.id),
  bimester: seminaryBimesterEnum("bimester").notNull(),
  grade: decimal("grade", { precision: 4, scale: 2 }), // 0.00 to 10.00
  comments: text("comments"),
  registeredBy: varchar("registered_by").references(() => users.id),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Seminary attendance
export const seminaryAttendance = pgTable("seminary_attendance", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  enrollmentId: varchar("enrollment_id").references(() => seminarySubjectEnrollments.id),
  attendanceDate: timestamp("attendance_date").notNull(),
  present: boolean("present").notNull().default(true),
  notes: text("notes"),
  registeredBy: varchar("registered_by").references(() => users.id),
  createdAt: timestamp("created_at").defaultNow(),
});

// Seminary relations
export const seminaryStudentsRelations = relations(seminaryStudents, ({ one, many }) => ({
  user: one(users, {
    fields: [seminaryStudents.userId],
    references: [users.id],
  }),
  enrollments: many(seminaryEnrollments),
  subjectEnrollments: many(seminarySubjectEnrollments),
}));

export const seminaryClassesRelations = relations(seminaryClasses, ({ many }) => ({
  enrollments: many(seminaryEnrollments),
  subjectEnrollments: many(seminarySubjectEnrollments),
}));

export const seminarySubjectsRelations = relations(seminarySubjects, ({ one, many }) => ({
  professor: one(users, {
    fields: [seminarySubjects.professorId],
    references: [users.id],
  }),
  enrollments: many(seminarySubjectEnrollments),
}));

export const seminaryEnrollmentsRelations = relations(seminaryEnrollments, ({ one }) => ({
  student: one(seminaryStudents, {
    fields: [seminaryEnrollments.studentId],
    references: [seminaryStudents.id],
  }),
  class: one(seminaryClasses, {
    fields: [seminaryEnrollments.classId],
    references: [seminaryClasses.id],
  }),
}));

export const seminarySubjectEnrollmentsRelations = relations(seminarySubjectEnrollments, ({ one, many }) => ({
  student: one(seminaryStudents, {
    fields: [seminarySubjectEnrollments.studentId],
    references: [seminaryStudents.id],
  }),
  subject: one(seminarySubjects, {
    fields: [seminarySubjectEnrollments.subjectId],
    references: [seminarySubjects.id],
  }),
  class: one(seminaryClasses, {
    fields: [seminarySubjectEnrollments.classId],
    references: [seminaryClasses.id],
  }),
  grades: many(seminaryGrades),
  attendances: many(seminaryAttendance),
}));

export const seminaryGradesRelations = relations(seminaryGrades, ({ one }) => ({
  enrollment: one(seminarySubjectEnrollments, {
    fields: [seminaryGrades.enrollmentId],
    references: [seminarySubjectEnrollments.id],
  }),
  registeredBy: one(users, {
    fields: [seminaryGrades.registeredBy],
    references: [users.id],
  }),
}));

export const seminaryAttendanceRelations = relations(seminaryAttendance, ({ one }) => ({
  enrollment: one(seminarySubjectEnrollments, {
    fields: [seminaryAttendance.enrollmentId],
    references: [seminarySubjectEnrollments.id],
  }),
  registeredBy: one(users, {
    fields: [seminaryAttendance.registeredBy],
    references: [users.id],
  }),
}));

// Seminary insert schemas
export const insertSeminaryStudentSchema = createInsertSchema(seminaryStudents).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertSeminaryClassSchema = createInsertSchema(seminaryClasses).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertSeminarySubjectSchema = createInsertSchema(seminarySubjects).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertSeminaryGradeSchema = createInsertSchema(seminaryGrades).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertSeminaryAttendanceSchema = createInsertSchema(seminaryAttendance).omit({
  id: true,
  createdAt: true,
});

export const insertSeminarySubjectEnrollmentSchema = createInsertSchema(seminarySubjectEnrollments).omit({
  id: true,
  enrolledAt: true,
});

// Seminary types
export type SeminaryStudent = typeof seminaryStudents.$inferSelect;
export type InsertSeminaryStudent = z.infer<typeof insertSeminaryStudentSchema>;
export type SeminaryClass = typeof seminaryClasses.$inferSelect;
export type InsertSeminaryClass = z.infer<typeof insertSeminaryClassSchema>;
export type SeminarySubject = typeof seminarySubjects.$inferSelect;
export type InsertSeminarySubject = z.infer<typeof insertSeminarySubjectSchema>;
export type SeminaryGrade = typeof seminaryGrades.$inferSelect;
export type InsertSeminaryGrade = z.infer<typeof insertSeminaryGradeSchema>;
export type SeminaryAttendance = typeof seminaryAttendance.$inferSelect;
export type InsertSeminaryAttendance = z.infer<typeof insertSeminaryAttendanceSchema>;
export type SeminarySubjectEnrollment = typeof seminarySubjectEnrollments.$inferSelect;
export type InsertSeminarySubjectEnrollment = z.infer<typeof insertSeminarySubjectEnrollmentSchema>;

// Zod schemas for form validation
export const insertMinistrySchema = createInsertSchema(ministries, {
  title: z.string().min(1, "Título é obrigatório"),
  description: z.string().min(1, "Descrição é obrigatória"), 
  coordinator: z.string().min(1, "Coordenador é obrigatório"),
  category: z.string().min(1, "Categoria é obrigatória"),
  contact: z.string().optional(),
  icon: z.string().default("Users"),
}).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export type InsertMinistry = typeof ministries.$inferInsert;
export type Ministry = typeof ministries.$inferSelect;

export const insertMinistryCategorySchema = createInsertSchema(ministryCategories, {
  name: z.string().min(1, "Nome é obrigatório"),
}).omit({
  id: true,
  createdAt: true,
});

export type MinistryCategory = typeof ministryCategories.$inferSelect;
export type InsertMinistryCategory = z.infer<typeof insertMinistryCategorySchema>;

export type Group = typeof groups.$inferSelect;
export type InsertGroup = z.infer<typeof insertGroupSchema>;
export type Transaction = typeof transactions.$inferSelect;
export type InsertTransaction = z.infer<typeof insertTransactionSchema>;
export type Event = typeof events.$inferSelect;
export type InsertEvent = z.infer<typeof insertEventSchema>;
export type EventRegistration = typeof eventRegistrations.$inferSelect;
export type InsertEventRegistration = z.infer<typeof insertEventRegistrationSchema>;
export type Teaching = typeof teachings.$inferSelect;
export type InsertTeaching = z.infer<typeof insertTeachingSchema>;
export type MediaItem = typeof mediaItems.$inferSelect;
export type InsertMediaItem = z.infer<typeof insertMediaItemSchema>;
export type Announcement = typeof announcements.$inferSelect;
export type InsertAnnouncement = z.infer<typeof insertAnnouncementSchema>;
export type SystemSetting = typeof systemSettings.$inferSelect;
export type InsertSystemSetting = z.infer<typeof insertSystemSettingSchema>;
