import { SignJWT, jwtVerify } from 'jose';
import bcrypt from 'bcryptjs';
import { promises as fs } from 'fs';
import path from 'path';

// Types
export interface User {
  id: string;
  email: string;
  passwordHash: string;
  name: string;
  role: 'admin' | 'editor';
  createdAt: string;
  lastLogin: string | null;
  mustChangePassword: boolean;
}

export interface UsersData {
  users: User[];
  loginAttempts: Record<string, { count: number; lastAttempt: number }>;
}

export interface JWTPayload {
  userId: string;
  email: string;
  role: string;
  iat: number;
  exp: number;
}

// Constants
const USERS_FILE = path.join(process.cwd(), 'data', 'users.json');
const JWT_SECRET = new TextEncoder().encode(
  process.env.ADMIN_JWT_SECRET || 'dolarbugun-default-secret-change-in-production-min32chars'
);
const JWT_EXPIRY = '24h';
const MAX_LOGIN_ATTEMPTS = 5;
const LOCKOUT_DURATION = 15 * 60 * 1000; // 15 minutes

// Helper functions
async function getUsersData(): Promise<UsersData> {
  try {
    const data = await fs.readFile(USERS_FILE, 'utf-8');
    return JSON.parse(data);
  } catch {
    return { users: [], loginAttempts: {} };
  }
}

async function saveUsersData(data: UsersData): Promise<void> {
  await fs.writeFile(USERS_FILE, JSON.stringify(data, null, 2), 'utf-8');
}

// Check if user is locked out
function isLockedOut(attempts: { count: number; lastAttempt: number } | undefined): boolean {
  if (!attempts) return false;
  if (attempts.count < MAX_LOGIN_ATTEMPTS) return false;

  const timeSinceLastAttempt = Date.now() - attempts.lastAttempt;
  return timeSinceLastAttempt < LOCKOUT_DURATION;
}

// Get remaining lockout time in seconds
function getLockoutRemaining(attempts: { count: number; lastAttempt: number }): number {
  const remaining = LOCKOUT_DURATION - (Date.now() - attempts.lastAttempt);
  return Math.ceil(remaining / 1000);
}

// Auth Service Functions
export async function authenticateUser(
  email: string,
  password: string
): Promise<{ success: boolean; token?: string; user?: Omit<User, 'passwordHash'>; error?: string; lockoutSeconds?: number }> {
  const data = await getUsersData();

  // Check lockout
  const attempts = data.loginAttempts[email];
  if (isLockedOut(attempts)) {
    return {
      success: false,
      error: 'Çok fazla başarısız deneme. Lütfen bekleyin.',
      lockoutSeconds: getLockoutRemaining(attempts)
    };
  }

  // Find user
  const user = data.users.find(u => u.email.toLowerCase() === email.toLowerCase());
  if (!user) {
    // Record failed attempt
    data.loginAttempts[email] = {
      count: (attempts?.count || 0) + 1,
      lastAttempt: Date.now()
    };
    await saveUsersData(data);

    return { success: false, error: 'Geçersiz e-posta veya şifre' };
  }

  // Verify password
  const isValid = await bcrypt.compare(password, user.passwordHash);
  if (!isValid) {
    // Record failed attempt
    data.loginAttempts[email] = {
      count: (attempts?.count || 0) + 1,
      lastAttempt: Date.now()
    };
    await saveUsersData(data);

    const remainingAttempts = MAX_LOGIN_ATTEMPTS - (data.loginAttempts[email]?.count || 0);
    return {
      success: false,
      error: remainingAttempts > 0
        ? `Geçersiz şifre. ${remainingAttempts} deneme hakkınız kaldı.`
        : 'Çok fazla başarısız deneme. 15 dakika bekleyin.'
    };
  }

  // Clear login attempts on success
  delete data.loginAttempts[email];

  // Update last login
  const userIndex = data.users.findIndex(u => u.id === user.id);
  data.users[userIndex].lastLogin = new Date().toISOString();
  await saveUsersData(data);

  // Generate JWT
  const token = await new SignJWT({
    userId: user.id,
    email: user.email,
    role: user.role
  })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime(JWT_EXPIRY)
    .sign(JWT_SECRET);

  // Return user without password hash
  const { passwordHash, ...safeUser } = user;

  return { success: true, token, user: safeUser };
}

export async function verifyToken(token: string): Promise<JWTPayload | null> {
  try {
    const { payload } = await jwtVerify(token, JWT_SECRET);
    return payload as unknown as JWTPayload;
  } catch {
    return null;
  }
}

export async function getUserById(userId: string): Promise<Omit<User, 'passwordHash'> | null> {
  const data = await getUsersData();
  const user = data.users.find(u => u.id === userId);
  if (!user) return null;

  const { passwordHash, ...safeUser } = user;
  return safeUser;
}

export async function getAllUsers(): Promise<Omit<User, 'passwordHash'>[]> {
  const data = await getUsersData();
  return data.users.map(({ passwordHash, ...user }) => user);
}

export async function createUser(
  email: string,
  password: string,
  name: string,
  role: 'admin' | 'editor' = 'editor'
): Promise<{ success: boolean; user?: Omit<User, 'passwordHash'>; error?: string }> {
  const data = await getUsersData();

  // Check if email exists
  if (data.users.some(u => u.email.toLowerCase() === email.toLowerCase())) {
    return { success: false, error: 'Bu e-posta adresi zaten kullanılıyor' };
  }

  // Hash password
  const passwordHash = await bcrypt.hash(password, 10);

  // Create user
  const newUser: User = {
    id: `user-${Date.now()}`,
    email,
    passwordHash,
    name,
    role,
    createdAt: new Date().toISOString(),
    lastLogin: null,
    mustChangePassword: false
  };

  data.users.push(newUser);
  await saveUsersData(data);

  const { passwordHash: _, ...safeUser } = newUser;
  return { success: true, user: safeUser };
}

export async function updatePassword(
  userId: string,
  currentPassword: string,
  newPassword: string
): Promise<{ success: boolean; error?: string }> {
  const data = await getUsersData();
  const userIndex = data.users.findIndex(u => u.id === userId);

  if (userIndex === -1) {
    return { success: false, error: 'Kullanıcı bulunamadı' };
  }

  const user = data.users[userIndex];

  // Verify current password
  const isValid = await bcrypt.compare(currentPassword, user.passwordHash);
  if (!isValid) {
    return { success: false, error: 'Mevcut şifre hatalı' };
  }

  // Validate new password
  if (newPassword.length < 8) {
    return { success: false, error: 'Yeni şifre en az 8 karakter olmalı' };
  }

  // Update password
  data.users[userIndex].passwordHash = await bcrypt.hash(newPassword, 10);
  data.users[userIndex].mustChangePassword = false;
  await saveUsersData(data);

  return { success: true };
}

export async function deleteUser(userId: string): Promise<{ success: boolean; error?: string }> {
  const data = await getUsersData();

  // Prevent deleting last admin
  const admins = data.users.filter(u => u.role === 'admin');
  const userToDelete = data.users.find(u => u.id === userId);

  if (userToDelete?.role === 'admin' && admins.length === 1) {
    return { success: false, error: 'Son admin kullanıcı silinemez' };
  }

  data.users = data.users.filter(u => u.id !== userId);
  await saveUsersData(data);

  return { success: true };
}

// Hash password utility (for initial setup)
export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 10);
}
