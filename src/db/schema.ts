import { pgTable, serial, text, timestamp, integer } from "drizzle-orm/pg-core";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  uid: text("uid").notNull().unique(),
  email: text("email").notNull(),
  name: text("name"),
  role: text("role").default("User"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const appointments = pgTable("appointments", {
  id: serial("id").primaryKey(),
  ticketId: text("ticket_id").notNull().unique(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  phone: text("phone"),
  service: text("service").notNull(),
  appointmentDate: text("appointment_date").notNull(),
  appointmentTime: text("appointment_time").notNull(),
  message: text("message"),
  status: text("status").default("Pending Admin Review"),
  dispatchedTo: text("dispatched_to").default("primeiot.innovation@gmail.com"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const inquiries = pgTable("inquiries", {
  id: serial("id").primaryKey(),
  ticketId: text("ticket_id").notNull().unique(),
  type: text("type").notNull(), // "Inquiry" | "Appointment" | "Manuscript"
  name: text("name").notNull(),
  email: text("email").notNull(),
  phone: text("phone"),
  service: text("service").notNull(),
  message: text("message"),
  status: text("status").default("Pending Admin Review"),
  dispatchedTo: text("dispatched_to").default("primeiot.innovation@gmail.com"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const googleForms = pgTable("google_forms", {
  id: serial("id").primaryKey(),
  formId: text("form_id").notNull().unique(),
  title: text("title").notNull(),
  formUrl: text("form_url").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const customDomains = pgTable("custom_domains", {
  id: serial("id").primaryKey(),
  domain: text("domain").notNull().unique(),
  targetService: text("target_service").default("Prime Tech Main App"),
  sslStatus: text("ssl_status").default("Pending Verification"), // "Active" | "Provisioning" | "Pending Verification" | "Failed"
  dnsStatus: text("dns_status").default("Pending"), // "Verified" | "Pending" | "Error"
  verificationToken: text("verification_token").notNull(),
  isPrimary: text("is_primary").default("false"),
  cnameTarget: text("cname_target").default("ais-pre-dqulqke6zhfo7mcugpncqe-774204420967.asia-southeast1.run.app"),
  createdAt: timestamp("created_at").defaultNow(),
});
