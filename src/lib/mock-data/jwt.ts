/**
 * Simple JWT-like token generator for mock authentication
 * Note: In production, this should be done on the backend with proper signing
 */

export interface AuthPayload {
  userId: string;
  email: string;
  role: string;
  name: string;
  iat: number;
  exp: number;
}

// Simple base64 encoding (NOT secure - for mock only)
function base64Encode(str: string): string {
  return btoa(str);
}

function base64Decode(str: string): string {
  return atob(str);
}

const JWT_SECRET = 'mock-secret-key-not-for-production';
const TOKEN_EXPIRY_HOURS = 24;

/**
 * Generate a mock JWT token
 * Format: header.payload.signature
 */
export function generateMockJWT(payload: Omit<AuthPayload, 'iat' | 'exp'>): string {
  const now = Math.floor(Date.now() / 1000);
  const exp = now + TOKEN_EXPIRY_HOURS * 60 * 60;

  const header = {
    alg: 'HS256',
    typ: 'JWT',
  };

  const fullPayload: AuthPayload = {
    ...payload,
    iat: now,
    exp: exp,
  };

  const encodedHeader = base64Encode(JSON.stringify(header));
  const encodedPayload = base64Encode(JSON.stringify(fullPayload));

  // Mock signature (not cryptographically valid)
  const mockSignature = base64Encode(JWT_SECRET + encodedPayload);

  return `${encodedHeader}.${encodedPayload}.${mockSignature}`;
}

/**
 * Decode and validate a mock JWT token
 */
export function decodeMockJWT(token: string): AuthPayload | null {
  try {
    const parts = token.split('.');
    if (parts.length !== 3) return null;

    const payload = JSON.parse(base64Decode(parts[1])) as AuthPayload;

    // Check expiration
    const now = Math.floor(Date.now() / 1000);
    if (payload.exp < now) {
      return null; // Token expired
    }

    return payload;
  } catch (error) {
    return null;
  }
}

/**
 * Check if token is expired
 */
export function isTokenExpired(token: string): boolean {
  const payload = decodeMockJWT(token);
  if (!payload) return true;

  const now = Math.floor(Date.now() / 1000);
  return payload.exp < now;
}

/**
 * Get payload from token without validation
 */
export function getTokenPayload(token: string): AuthPayload | null {
  try {
    const parts = token.split('.');
    if (parts.length !== 3) return null;
    return JSON.parse(base64Decode(parts[1])) as AuthPayload;
  } catch {
    return null;
  }
}
