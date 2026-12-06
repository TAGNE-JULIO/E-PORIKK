import crypto from 'node:crypto'
import Member from 'App/Models/Member'

const JWT_SECRET = process.env.APP_KEY || 'eporikk_super_secure_secret_key_2026_polytech'
const TOKEN_TTL_SECONDS = 60 * 60 * 24 * 30 // 30 jours

export class AuthService {
  public static hashPassword(password: string): string {
    const salt = crypto.randomBytes(16).toString('base64url')
    const derived = crypto.scryptSync(password, salt, 64)
    return `scrypt$${salt}$${derived.toString('base64url')}`
  }

  public static verifyPassword(password: string, storedHash: string): boolean {
    try {
      const parts = storedHash.split('$')
      if (parts.length < 3 || parts[0] !== 'scrypt') return false
      const salt = parts[1]
      const expected = Buffer.from(parts[2], 'base64url')
      const derived = crypto.scryptSync(password, salt, expected.length)
      return crypto.timingSafeEqual(derived, expected)
    } catch {
      return false
    }
  }

  public static generateToken(memberId: number): string {
    const expiresAt = Math.floor(Date.now() / 1000) + TOKEN_TTL_SECONDS
    const payload = `${memberId}.${expiresAt}`
    const signature = crypto.createHmac('sha256', JWT_SECRET).update(payload).digest('base64url')
    return `${payload}.${signature}`
  }

  public static verifyToken(token: string): number | null {
    try {
      const [idStr, expStr, sig] = token.split('.')
      if (!idStr || !expStr || !sig) return null
      const expiresAt = Number(expStr)
      if (expiresAt < Math.floor(Date.now() / 1000)) return null

      const payload = `${idStr}.${expStr}`
      const expectedSig = crypto.createHmac('sha256', JWT_SECRET).update(payload).digest('base64url')
      if (!crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expectedSig))) return null

      return parseInt(idStr, 10)
    } catch {
      return null
    }
  }

  public static async authenticateMember(authHeader?: string): Promise<Member | null> {
    if (!authHeader) return null
    const parts = authHeader.split(' ')
    const token = parts.length === 2 ? parts[1] : parts[0]
    if (!token) return null

    const memberId = this.verifyToken(token)
    if (!memberId) return null

    const member = await Member.find(memberId)
    return member
  }
}
