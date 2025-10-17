import {
  users,
  groups,
  transactions,
  events,
  eventRegistrations,
  teachings,
  mediaItems,
  announcements,
  financialCategories,
  systemSettings,
  seminaryStudents,
  seminaryClasses,
  seminarySubjects,
  seminarySubjectEnrollments,
  seminaryGrades,
  seminaryAttendance,
  type User,
  type UpsertUser,
  type Group,
  type InsertGroup,
  type Transaction,
  type InsertTransaction,
  type Event,
  type InsertEvent,
  type EventRegistration,
  type InsertEventRegistration,
  type Teaching,
  type InsertTeaching,
  type MediaItem,
  type InsertMediaItem,
  type Announcement,
  type InsertAnnouncement,
  type SystemSetting,
  type InsertSystemSetting,
  type SeminaryStudent,
  type InsertSeminaryStudent,
  type SeminaryClass,
  type InsertSeminaryClass,
  type SeminarySubject,
  type InsertSeminarySubject,
  type SeminaryGrade,
  type InsertSeminaryGrade,
  type SeminaryAttendance,
  type InsertSeminaryAttendance,
} from "@shared/schema";
import { db } from "./db";
import { eq, desc, and, gte, lte, like, sql } from "drizzle-orm";

export interface IStorage {
  // User operations
  getUser(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: Partial<User>): Promise<User>;
  upsertUser(user: UpsertUser): Promise<User>;
  updateUserStripeInfo(id: string, info: { stripeCustomerId?: string; stripeSubscriptionId?: string }): Promise<User>;
  
  // Members management
  getAllUsers(): Promise<User[]>;
  updateUserRole(id: string, role: 'admin' | 'financial' | 'secretary' | 'leader' | 'media' | 'youth' | 'member'): Promise<User>;
  getUsersByRole(role: string): Promise<User[]>;
  getBirthdayUsers(month: number): Promise<User[]>;
  
  // Groups management
  getAllGroups(): Promise<Group[]>;
  getGroupById(id: string): Promise<Group | undefined>;
  createGroup(group: InsertGroup): Promise<Group>;
  updateGroup(id: string, group: Partial<InsertGroup>): Promise<Group>;
  deleteGroup(id: string): Promise<void>;
  getGroupsByLeader(leaderId: string): Promise<Group[]>;
  
  // Financial management
  getAllTransactions(): Promise<Transaction[]>;
  getTransactionsByDateRange(startDate: Date, endDate: Date): Promise<Transaction[]>;
  createTransaction(transaction: InsertTransaction): Promise<Transaction>;
  updateTransaction(id: string, transaction: Partial<InsertTransaction>): Promise<Transaction>;
  deleteTransaction(id: string): Promise<void>;
  getFinancialSummary(month: number, year: number): Promise<{
    totalIncome: number;
    totalExpenses: number;
    balance: number;
  }>;
  
  // Events management
  getAllEvents(): Promise<Event[]>;
  getEventById(id: string): Promise<Event | undefined>;
  createEvent(event: InsertEvent): Promise<Event>;
  updateEvent(id: string, event: Partial<InsertEvent>): Promise<Event>;
  deleteEvent(id: string): Promise<void>;
  getUpcomingEvents(): Promise<Event[]>;
  
  // Event registrations
  getEventRegistrations(eventId: string): Promise<EventRegistration[]>;
  createEventRegistration(registration: InsertEventRegistration): Promise<EventRegistration>;
  updateEventRegistration(id: string, registration: Partial<InsertEventRegistration>): Promise<EventRegistration>;
  checkInRegistration(id: string): Promise<EventRegistration>;
  
  // Teaching materials
  getAllTeachings(): Promise<Teaching[]>;
  getTeachingById(id: string): Promise<Teaching | undefined>;
  createTeaching(teaching: InsertTeaching): Promise<Teaching>;
  updateTeaching(id: string, teaching: Partial<InsertTeaching>): Promise<Teaching>;
  deleteTeaching(id: string): Promise<void>;
  getTeachingsByCategory(category: string): Promise<Teaching[]>;
  
  // Media management
  getAllMediaItems(): Promise<MediaItem[]>;
  getMediaItemById(id: string): Promise<MediaItem | undefined>;
  createMediaItem(item: InsertMediaItem): Promise<MediaItem>;
  updateMediaItem(id: string, item: Partial<InsertMediaItem>): Promise<MediaItem>;
  deleteMediaItem(id: string): Promise<void>;
  getPublicMediaItems(): Promise<MediaItem[]>;
  
  // Announcements
  getAllAnnouncements(): Promise<Announcement[]>;
  getPublicAnnouncements(): Promise<Announcement[]>;
  createAnnouncement(announcement: InsertAnnouncement): Promise<Announcement>;
  updateAnnouncement(id: string, announcement: Partial<InsertAnnouncement>): Promise<Announcement>;
  deleteAnnouncement(id: string): Promise<void>;
  
  // System Settings
  getAllSystemSettings(): Promise<SystemSetting[]>;
  getSystemSetting(key: string): Promise<SystemSetting | undefined>;
  upsertSystemSetting(setting: InsertSystemSetting): Promise<SystemSetting>;
  deleteSystemSetting(id: string): Promise<void>;
  
  // Seminary - Students
  getAllSeminaryStudents(): Promise<SeminaryStudent[]>;
  getSeminaryStudentById(id: string): Promise<SeminaryStudent | undefined>;
  createSeminaryStudent(student: InsertSeminaryStudent): Promise<SeminaryStudent>;
  updateSeminaryStudent(id: string, student: Partial<InsertSeminaryStudent>): Promise<SeminaryStudent>;
  deleteSeminaryStudent(id: string): Promise<void>;
  getSeminaryStudentsByStatus(status: string): Promise<SeminaryStudent[]>;
  
  // Seminary - Classes
  getAllSeminaryClasses(): Promise<SeminaryClass[]>;
  getSeminaryClassById(id: string): Promise<SeminaryClass | undefined>;
  createSeminaryClass(semClass: InsertSeminaryClass): Promise<SeminaryClass>;
  updateSeminaryClass(id: string, semClass: Partial<InsertSeminaryClass>): Promise<SeminaryClass>;
  deleteSeminaryClass(id: string): Promise<void>;
  getActiveSeminaryClasses(): Promise<SeminaryClass[]>;
  
  // Seminary - Subjects
  getAllSeminarySubjects(): Promise<SeminarySubject[]>;
  getSeminarySubjectById(id: string): Promise<SeminarySubject | undefined>;
  createSeminarySubject(subject: InsertSeminarySubject): Promise<SeminarySubject>;
  updateSeminarySubject(id: string, subject: Partial<InsertSeminarySubject>): Promise<SeminarySubject>;
  deleteSeminarySubject(id: string): Promise<void>;
  getSeminarySubjectsByYearLevel(yearLevel: string): Promise<SeminarySubject[]>;
  
  // Seminary - Grades
  getSeminaryGradesByEnrollment(enrollmentId: string): Promise<SeminaryGrade[]>;
  createSeminaryGrade(grade: InsertSeminaryGrade): Promise<SeminaryGrade>;
  updateSeminaryGrade(id: string, grade: Partial<InsertSeminaryGrade>): Promise<SeminaryGrade>;
  deleteSeminaryGrade(id: string): Promise<void>;
  getStudentGradesBySubject(studentId: string, subjectId: string, year: number): Promise<SeminaryGrade[]>;
  
  // Seminary - Subject Enrollments
  getSeminaryEnrollmentsByStudent(studentId: string): Promise<SeminarySubjectEnrollment[]>;
  getSeminaryEnrollmentsBySubject(subjectId: string): Promise<SeminarySubjectEnrollment[]>;
  createSeminaryEnrollment(enrollment: InsertSeminarySubjectEnrollment): Promise<SeminarySubjectEnrollment>;
  deleteSeminaryEnrollment(id: string): Promise<void>;

  // Seminary - Attendance
  getSeminaryAttendanceByEnrollment(enrollmentId: string): Promise<SeminaryAttendance[]>;
  createSeminaryAttendance(attendance: InsertSeminaryAttendance): Promise<SeminaryAttendance>;
  updateSeminaryAttendance(id: string, attendance: Partial<InsertSeminaryAttendance>): Promise<SeminaryAttendance>;
  deleteSeminaryAttendance(id: string): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  // User operations
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.email, email));
    return user;
  }

  async createUser(user: Partial<User>): Promise<User> {
    const [newUser] = await db.insert(users).values({
      email: user.email!,
      password: user.password,
      firstName: user.firstName,
      lastName: user.lastName,
      role: user.role || 'member',
    }).returning();
    return newUser;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  async updateUserStripeInfo(id: string, info: { stripeCustomerId?: string; stripeSubscriptionId?: string }): Promise<User> {
    const [user] = await db
      .update(users)
      .set({ ...info, updatedAt: new Date() })
      .where(eq(users.id, id))
      .returning();
    return user;
  }

  // Members management
  async getAllUsers(): Promise<User[]> {
    return await db.select().from(users).orderBy(users.firstName, users.lastName);
  }

  async updateUserRole(id: string, role: 'admin' | 'financial' | 'secretary' | 'leader' | 'media' | 'youth' | 'member'): Promise<User> {
    const [user] = await db
      .update(users)
      .set({ role, updatedAt: new Date() })
      .where(eq(users.id, id))
      .returning();
    return user;
  }

  async getUsersByRole(role: string): Promise<User[]> {
    return await db.select().from(users).where(eq(users.role, role));
  }

  async getBirthdayUsers(month: number): Promise<User[]> {
    return await db
      .select()
      .from(users)
      .where(sql`EXTRACT(month FROM birth_date) = ${month}`)
      .orderBy(sql`EXTRACT(day FROM birth_date)`);
  }

  // Groups management
  async getAllGroups(): Promise<Group[]> {
    return await db.select().from(groups).orderBy(groups.name);
  }

  async getGroupById(id: string): Promise<Group | undefined> {
    const [group] = await db.select().from(groups).where(eq(groups.id, id));
    return group;
  }

  async createGroup(group: InsertGroup): Promise<Group> {
    const [newGroup] = await db.insert(groups).values(group).returning();
    return newGroup;
  }

  async updateGroup(id: string, group: Partial<InsertGroup>): Promise<Group> {
    const [updatedGroup] = await db
      .update(groups)
      .set({ ...group, updatedAt: new Date() })
      .where(eq(groups.id, id))
      .returning();
    return updatedGroup;
  }

  async deleteGroup(id: string): Promise<void> {
    await db.delete(groups).where(eq(groups.id, id));
  }

  async getGroupsByLeader(leaderId: string): Promise<Group[]> {
    return await db
      .select()
      .from(groups)
      .where(eq(groups.leaderId, leaderId))
      .orderBy(groups.name);
  }

  // Financial management
  async getAllTransactions(): Promise<Transaction[]> {
    return await db.select().from(transactions).orderBy(desc(transactions.transactionDate));
  }

  async getTransactionsByDateRange(startDate: Date, endDate: Date): Promise<Transaction[]> {
    return await db
      .select()
      .from(transactions)
      .where(
        and(
          gte(transactions.transactionDate, startDate),
          lte(transactions.transactionDate, endDate)
        )
      )
      .orderBy(desc(transactions.transactionDate));
  }

  async createTransaction(transaction: InsertTransaction): Promise<Transaction> {
    const [newTransaction] = await db.insert(transactions).values(transaction).returning();
    return newTransaction;
  }

  async updateTransaction(id: string, transaction: Partial<InsertTransaction>): Promise<Transaction> {
    const [updatedTransaction] = await db
      .update(transactions)
      .set({ ...transaction, updatedAt: new Date() })
      .where(eq(transactions.id, id))
      .returning();
    return updatedTransaction;
  }

  async deleteTransaction(id: string): Promise<void> {
    await db.delete(transactions).where(eq(transactions.id, id));
  }

  async getFinancialSummary(month: number, year: number): Promise<{
    totalIncome: number;
    totalExpenses: number;
    balance: number;
  }> {
    const startDate = new Date(year, month - 1, 1);
    const endDate = new Date(year, month, 0);

    const results = await db
      .select({
        type: transactions.type,
        total: sql<number>`SUM(CAST(${transactions.amount} AS NUMERIC))`,
      })
      .from(transactions)
      .where(
        and(
          gte(transactions.transactionDate, startDate),
          lte(transactions.transactionDate, endDate)
        )
      )
      .groupBy(transactions.type);

    const income = results.find(r => r.type === 'income')?.total || 0;
    const expenses = results.find(r => r.type === 'expense')?.total || 0;

    return {
      totalIncome: Number(income),
      totalExpenses: Number(expenses),
      balance: Number(income) - Number(expenses),
    };
  }

  // Events management
  async getAllEvents(): Promise<Event[]> {
    return await db.select().from(events).orderBy(desc(events.startDate));
  }

  async getEventById(id: string): Promise<Event | undefined> {
    const [event] = await db.select().from(events).where(eq(events.id, id));
    return event;
  }

  async createEvent(event: InsertEvent): Promise<Event> {
    const [newEvent] = await db.insert(events).values(event).returning();
    return newEvent;
  }

  async updateEvent(id: string, event: Partial<InsertEvent>): Promise<Event> {
    const [updatedEvent] = await db
      .update(events)
      .set({ ...event, updatedAt: new Date() })
      .where(eq(events.id, id))
      .returning();
    return updatedEvent;
  }

  async deleteEvent(id: string): Promise<void> {
    await db.delete(events).where(eq(events.id, id));
  }

  async getUpcomingEvents(): Promise<Event[]> {
    return await db
      .select()
      .from(events)
      .where(gte(events.startDate, new Date()))
      .orderBy(events.startDate)
      .limit(10);
  }

  // Event registrations
  async getEventRegistrations(eventId: string): Promise<EventRegistration[]> {
    return await db
      .select()
      .from(eventRegistrations)
      .where(eq(eventRegistrations.eventId, eventId))
      .orderBy(desc(eventRegistrations.registeredAt));
  }

  async createEventRegistration(registration: InsertEventRegistration): Promise<EventRegistration> {
    const [newRegistration] = await db.insert(eventRegistrations).values(registration).returning();
    return newRegistration;
  }

  async updateEventRegistration(id: string, registration: Partial<InsertEventRegistration>): Promise<EventRegistration> {
    const [updatedRegistration] = await db
      .update(eventRegistrations)
      .set(registration)
      .where(eq(eventRegistrations.id, id))
      .returning();
    return updatedRegistration;
  }

  async checkInRegistration(id: string): Promise<EventRegistration> {
    const [checkedInRegistration] = await db
      .update(eventRegistrations)
      .set({ checkedIn: true, checkedInAt: new Date() })
      .where(eq(eventRegistrations.id, id))
      .returning();
    return checkedInRegistration;
  }

  // Teaching materials
  async getAllTeachings(): Promise<Teaching[]> {
    return await db.select().from(teachings).orderBy(desc(teachings.createdAt));
  }

  async getTeachingById(id: string): Promise<Teaching | undefined> {
    const [teaching] = await db.select().from(teachings).where(eq(teachings.id, id));
    return teaching;
  }

  async createTeaching(teaching: InsertTeaching): Promise<Teaching> {
    const [newTeaching] = await db.insert(teachings).values(teaching).returning();
    return newTeaching;
  }

  async updateTeaching(id: string, teaching: Partial<InsertTeaching>): Promise<Teaching> {
    const [updatedTeaching] = await db
      .update(teachings)
      .set({ ...teaching, updatedAt: new Date() })
      .where(eq(teachings.id, id))
      .returning();
    return updatedTeaching;
  }

  async deleteTeaching(id: string): Promise<void> {
    await db.delete(teachings).where(eq(teachings.id, id));
  }

  async getTeachingsByCategory(category: string): Promise<Teaching[]> {
    return await db
      .select()
      .from(teachings)
      .where(eq(teachings.category, category))
      .orderBy(desc(teachings.createdAt));
  }

  // Media management
  async getAllMediaItems(): Promise<MediaItem[]> {
    return await db.select().from(mediaItems).orderBy(desc(mediaItems.createdAt));
  }

  async getMediaItemById(id: string): Promise<MediaItem | undefined> {
    const [item] = await db.select().from(mediaItems).where(eq(mediaItems.id, id));
    return item;
  }

  async createMediaItem(item: InsertMediaItem): Promise<MediaItem> {
    const [newItem] = await db.insert(mediaItems).values(item).returning();
    return newItem;
  }

  async updateMediaItem(id: string, item: Partial<InsertMediaItem>): Promise<MediaItem> {
    const [updatedItem] = await db
      .update(mediaItems)
      .set(item)
      .where(eq(mediaItems.id, id))
      .returning();
    return updatedItem;
  }

  async deleteMediaItem(id: string): Promise<void> {
    await db.delete(mediaItems).where(eq(mediaItems.id, id));
  }

  async getPublicMediaItems(): Promise<MediaItem[]> {
    return await db
      .select()
      .from(mediaItems)
      .where(eq(mediaItems.isPublic, true))
      .orderBy(desc(mediaItems.createdAt));
  }

  // Announcements
  async getAllAnnouncements(): Promise<Announcement[]> {
    return await db.select().from(announcements).orderBy(desc(announcements.createdAt));
  }

  async getPublicAnnouncements(): Promise<Announcement[]> {
    return await db
      .select()
      .from(announcements)
      .where(eq(announcements.isPublic, true))
      .orderBy(desc(announcements.createdAt));
  }

  async createAnnouncement(announcement: InsertAnnouncement): Promise<Announcement> {
    const [newAnnouncement] = await db.insert(announcements).values(announcement).returning();
    return newAnnouncement;
  }

  async updateAnnouncement(id: string, announcement: Partial<InsertAnnouncement>): Promise<Announcement> {
    const [updatedAnnouncement] = await db
      .update(announcements)
      .set({ ...announcement, updatedAt: new Date() })
      .where(eq(announcements.id, id))
      .returning();
    return updatedAnnouncement;
  }

  async deleteAnnouncement(id: string): Promise<void> {
    await db.delete(announcements).where(eq(announcements.id, id));
  }
  
  // System Settings
  async getAllSystemSettings(): Promise<SystemSetting[]> {
    return await db.select().from(systemSettings).orderBy(systemSettings.settingKey);
  }
  
  async getSystemSetting(key: string): Promise<SystemSetting | undefined> {
    const [setting] = await db.select().from(systemSettings).where(eq(systemSettings.settingKey, key));
    return setting;
  }
  
  async upsertSystemSetting(settingData: InsertSystemSetting): Promise<SystemSetting> {
    const [setting] = await db
      .insert(systemSettings)
      .values(settingData)
      .onConflictDoUpdate({
        target: systemSettings.settingKey,
        set: {
          ...settingData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return setting;
  }
  
  async deleteSystemSetting(id: string): Promise<void> {
    await db.delete(systemSettings).where(eq(systemSettings.id, id));
  }
  
  // Seminary - Students
  async getAllSeminaryStudents(): Promise<SeminaryStudent[]> {
    return await db.select().from(seminaryStudents).orderBy(seminaryStudents.fullName);
  }

  async getSeminaryStudentById(id: string): Promise<SeminaryStudent | undefined> {
    const [student] = await db.select().from(seminaryStudents).where(eq(seminaryStudents.id, id));
    return student;
  }

  async createSeminaryStudent(student: InsertSeminaryStudent): Promise<SeminaryStudent> {
    const [newStudent] = await db.insert(seminaryStudents).values(student).returning();
    return newStudent;
  }

  async updateSeminaryStudent(id: string, student: Partial<InsertSeminaryStudent>): Promise<SeminaryStudent> {
    const [updatedStudent] = await db
      .update(seminaryStudents)
      .set({ ...student, updatedAt: new Date() })
      .where(eq(seminaryStudents.id, id))
      .returning();
    return updatedStudent;
  }

  async deleteSeminaryStudent(id: string): Promise<void> {
    await db.delete(seminaryStudents).where(eq(seminaryStudents.id, id));
  }

  async getSeminaryStudentsByStatus(status: string): Promise<SeminaryStudent[]> {
    return await db.select().from(seminaryStudents).where(sql`${seminaryStudents.status} = ${status}`);
  }

  // Seminary - Classes
  async getAllSeminaryClasses(): Promise<SeminaryClass[]> {
    return await db.select().from(seminaryClasses).orderBy(desc(seminaryClasses.year), seminaryClasses.name);
  }

  async getSeminaryClassById(id: string): Promise<SeminaryClass | undefined> {
    const [semClass] = await db.select().from(seminaryClasses).where(eq(seminaryClasses.id, id));
    return semClass;
  }

  async createSeminaryClass(semClass: InsertSeminaryClass): Promise<SeminaryClass> {
    const [newClass] = await db.insert(seminaryClasses).values(semClass).returning();
    return newClass;
  }

  async updateSeminaryClass(id: string, semClass: Partial<InsertSeminaryClass>): Promise<SeminaryClass> {
    const [updatedClass] = await db
      .update(seminaryClasses)
      .set({ ...semClass, updatedAt: new Date() })
      .where(eq(seminaryClasses.id, id))
      .returning();
    return updatedClass;
  }

  async deleteSeminaryClass(id: string): Promise<void> {
    await db.delete(seminaryClasses).where(eq(seminaryClasses.id, id));
  }

  async getActiveSeminaryClasses(): Promise<SeminaryClass[]> {
    return await db
      .select()
      .from(seminaryClasses)
      .where(eq(seminaryClasses.isActive, true))
      .orderBy(desc(seminaryClasses.year), seminaryClasses.name);
  }

  // Seminary - Subjects
  async getAllSeminarySubjects(): Promise<SeminarySubject[]> {
    return await db.select().from(seminarySubjects).orderBy(seminarySubjects.yearLevel, seminarySubjects.name);
  }

  async getSeminarySubjectById(id: string): Promise<SeminarySubject | undefined> {
    const [subject] = await db.select().from(seminarySubjects).where(eq(seminarySubjects.id, id));
    return subject;
  }

  async createSeminarySubject(subject: InsertSeminarySubject): Promise<SeminarySubject> {
    const [newSubject] = await db.insert(seminarySubjects).values(subject).returning();
    return newSubject;
  }

  async updateSeminarySubject(id: string, subject: Partial<InsertSeminarySubject>): Promise<SeminarySubject> {
    const [updatedSubject] = await db
      .update(seminarySubjects)
      .set({ ...subject, updatedAt: new Date() })
      .where(eq(seminarySubjects.id, id))
      .returning();
    return updatedSubject;
  }

  async deleteSeminarySubject(id: string): Promise<void> {
    await db.delete(seminarySubjects).where(eq(seminarySubjects.id, id));
  }

  async getSeminarySubjectsByYearLevel(yearLevel: string): Promise<SeminarySubject[]> {
    return await db
      .select()
      .from(seminarySubjects)
      .where(sql`${seminarySubjects.yearLevel} = ${yearLevel}`)
      .orderBy(seminarySubjects.name);
  }

  // Seminary - Grades
  async getSeminaryGradesByEnrollment(enrollmentId: string): Promise<SeminaryGrade[]> {
    return await db
      .select()
      .from(seminaryGrades)
      .where(eq(seminaryGrades.enrollmentId, enrollmentId))
      .orderBy(seminaryGrades.bimester);
  }

  async createSeminaryGrade(grade: InsertSeminaryGrade): Promise<SeminaryGrade> {
    const [newGrade] = await db.insert(seminaryGrades).values(grade).returning();
    return newGrade;
  }

  async updateSeminaryGrade(id: string, grade: Partial<InsertSeminaryGrade>): Promise<SeminaryGrade> {
    const [updatedGrade] = await db
      .update(seminaryGrades)
      .set({ ...grade, updatedAt: new Date() })
      .where(eq(seminaryGrades.id, id))
      .returning();
    return updatedGrade;
  }

  async deleteSeminaryGrade(id: string): Promise<void> {
    await db.delete(seminaryGrades).where(eq(seminaryGrades.id, id));
  }

  async getStudentGradesBySubject(studentId: string, subjectId: string, year: number): Promise<any[]> {
    return await db
      .select({
        id: seminaryGrades.id,
        enrollmentId: seminaryGrades.enrollmentId,
        bimester: seminaryGrades.bimester,
        grade: seminaryGrades.grade,
        comments: seminaryGrades.comments,
        registeredBy: seminaryGrades.registeredBy,
        createdAt: seminaryGrades.createdAt,
        updatedAt: seminaryGrades.updatedAt,
      })
      .from(seminaryGrades)
      .innerJoin(seminarySubjectEnrollments, eq(seminaryGrades.enrollmentId, seminarySubjectEnrollments.id))
      .where(
        and(
          eq(seminarySubjectEnrollments.studentId, studentId),
          eq(seminarySubjectEnrollments.subjectId, subjectId),
          eq(seminarySubjectEnrollments.year, year)
        )
      )
      .orderBy(seminaryGrades.bimester);
  }

  // Seminary - Attendance
  async getSeminaryAttendanceByEnrollment(enrollmentId: string): Promise<SeminaryAttendance[]> {
    return await db
      .select()
      .from(seminaryAttendance)
      .where(eq(seminaryAttendance.enrollmentId, enrollmentId))
      .orderBy(desc(seminaryAttendance.attendanceDate));
  }

  async createSeminaryAttendance(attendance: InsertSeminaryAttendance): Promise<SeminaryAttendance> {
    const [newAttendance] = await db.insert(seminaryAttendance).values(attendance).returning();
    return newAttendance;
  }

  async updateSeminaryAttendance(id: string, attendance: Partial<InsertSeminaryAttendance>): Promise<SeminaryAttendance> {
    const [updatedAttendance] = await db
      .update(seminaryAttendance)
      .set(attendance)
      .where(eq(seminaryAttendance.id, id))
      .returning();
    return updatedAttendance;
  }

  async deleteSeminaryAttendance(id: string): Promise<void> {
    await db.delete(seminaryAttendance).where(eq(seminaryAttendance.id, id));
  }

  // Seminary - Subject Enrollments
  async getSeminaryEnrollmentsByStudent(studentId: string): Promise<SeminarySubjectEnrollment[]> {
    return await db
      .select()
      .from(seminarySubjectEnrollments)
      .where(eq(seminarySubjectEnrollments.studentId, studentId));
  }

  async getSeminaryEnrollmentsBySubject(subjectId: string): Promise<SeminarySubjectEnrollment[]> {
    return await db
      .select()
      .from(seminarySubjectEnrollments)
      .where(eq(seminarySubjectEnrollments.subjectId, subjectId));
  }

  async createSeminaryEnrollment(enrollment: InsertSeminarySubjectEnrollment): Promise<SeminarySubjectEnrollment> {
    const [newEnrollment] = await db.insert(seminarySubjectEnrollments).values(enrollment).returning();
    return newEnrollment;
  }

  async deleteSeminaryEnrollment(id: string): Promise<void> {
    await db.delete(seminarySubjectEnrollments).where(eq(seminarySubjectEnrollments.id, id));
  }
}

export const storage = new DatabaseStorage();
