import { BaseModel, column, hasMany, HasMany } from '@ioc:Adonis/Lucid/Orm'
import { DateTime } from 'luxon'
import Contribution from 'App/Models/Contribution'

export type MemberStatus = 'active' | 'inactive'

export default class Member extends BaseModel {
  @column({ isPrimary: true })
  public id: number

  @column()
  public name: string

  @column()
  public firstName: string | null

  @column()
  public lastName: string | null

  @column()
  public matricule: string | null

  @column()
  public birthDate: string | null

  @column()
  public level: string | null

  @column()
  public sex: 'H' | 'F' | null

  @column()
  public email: string

  @column()
  public phone: string | null

  @column()
  public role: string | null

  @column()
  public department: string | null

  @column()
  public imageUrl: string | null

  @column()
  public bio: string | null

  @column()
  public status: MemberStatus

  @column({ serializeAs: null })
  public passwordHash: string | null

  @column()
  public membershipFeePaid: boolean

  @column({ serializeAs: null })
  public membershipToken: string | null

  @column({ serializeAs: null })
  public authToken: string | null

  @hasMany(() => Contribution)
  public contributions: HasMany<typeof Contribution>

  @column.dateTime({ autoCreate: true })
  public createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  public updatedAt: DateTime
}
