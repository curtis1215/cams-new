/**
 * 使用者相關型別定義
 */

export type UserRole = 'admin' | 'operator' | 'viewer' | 'finance' | 'support'
export type UserStatus = 'enabled' | 'disabled'

export interface User {
  id: number
  username: string
  name: string
  email: string
  role: UserRole
  status: UserStatus
  lastLoginTime?: string
  createTime: string
}
