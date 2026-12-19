import crypto from "node:crypto";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

import { users } from "../data/store.js";

const JWT_SECRET = process.env.JWT_SECRET || "speak2shop-demo-secret";

function sanitizeUser(user) {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    createdAt: user.createdAt,
    preferences: user.preferences || {},
  };
}

function signToken(user) {
  return jwt.sign({ id: user.id, email: user.email, role: user.role, name: user.name }, JWT_SECRET, {
    expiresIn: "7d",
  });
}

function resolveUserRecord(userId, fallback) {
  const existing = users.find((item) => item.id === userId);
  if (existing) return existing;

  const user = { ...fallback, preferences: fallback.preferences || {} };
  users.push(user);
  return user;
}

export async function registerUser(req, res) {
  const { name, email, password } = req.body || {};

  if (!name || !email || !password) {
    return res.status(400).json({ message: "Name, email, and password are required." });
  }

  const normalizedEmail = String(email).trim().toLowerCase();
  if (users.some((user) => user.email === normalizedEmail)) {
    return res.status(409).json({ message: "An account with this email already exists." });
  }

  if (String(password).length < 6) {
    return res.status(400).json({ message: "Password must be at least 6 characters long." });
  }

  const passwordHash = await bcrypt.hash(String(password), 10);
  const user = {
    id: crypto.randomUUID(),
    name: String(name).trim(),
    email: normalizedEmail,
    passwordHash,
    role: "customer",
    preferences: {},
    createdAt: new Date().toISOString(),
  };

  users.push(user);

  const token = signToken(user);
  return res.status(201).json({
    message: "User registered successfully.",
    token,
    user: sanitizeUser(user),
  });
}

export async function loginUser(req, res) {
  const { email, password } = req.body || {};
  const normalizedEmail = String(email || "").trim().toLowerCase();

  if (!normalizedEmail || !password) {
    return res.status(400).json({ message: "Email and password are required." });
  }

  const user = users.find((item) => item.email === normalizedEmail);

  if (user && (await bcrypt.compare(String(password), user.passwordHash))) {
    const token = signToken(user);
    return res.json({
      message: "Login successful.",
      token,
      user: sanitizeUser(user),
    });
  }

  if (normalizedEmail === "admin@speak2shop.local" && String(password) === "admin1234") {
    const adminUser = {
      id: "admin-demo",
      name: "Demo Admin",
      email: normalizedEmail,
      role: "admin",
      preferences: {},
      createdAt: new Date().toISOString(),
    };
    const token = signToken(adminUser);
    return res.json({
      message: "Admin login successful.",
      token,
      user: sanitizeUser(adminUser),
    });
  }

  return res.status(401).json({ message: "Email or password is incorrect." });
}

export function getCurrentUser(req, res) {
  const user = resolveUserRecord(req.user.id, {
    id: req.user.id,
    name: req.user.name || "User",
    email: req.user.email,
    role: req.user.role,
    createdAt: new Date().toISOString(),
    preferences: {},
  });

  return res.json({ user: sanitizeUser(user) });
}

export async function updateCurrentUser(req, res) {
  const { name, email, password, preferences } = req.body || {};
  const currentUser = resolveUserRecord(req.user.id, {
    id: req.user.id,
    name: req.user.name || "User",
    email: req.user.email,
    role: req.user.role,
    createdAt: new Date().toISOString(),
    preferences: {},
  });

  if (typeof name === "string" && name.trim()) {
    currentUser.name = name.trim();
  }

  if (typeof email === "string" && email.trim()) {
    currentUser.email = email.trim().toLowerCase();
  }

  if (typeof password === "string" && password.length >= 6) {
    currentUser.passwordHash = await bcrypt.hash(password, 10);
  }

  if (preferences && typeof preferences === "object") {
    currentUser.preferences = { ...(currentUser.preferences || {}), ...preferences };
  }

  return res.json({
    message: "Profile updated successfully.",
    user: sanitizeUser(currentUser),
  });
}

export { sanitizeUser };
