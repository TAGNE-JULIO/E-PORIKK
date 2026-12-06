import { BaseModel, belongsTo, BelongsTo, column } from '@ioc:Adonis/Lucid/Orm'
import { DateTime } from 'luxon'
import Member from 'App/Models/Member'

export type PaymentMethod = 'mobile_money' | 'card' | 'cash'
export type ContributionStatus = 'paid' | 'pending' | 'failed'

export default class Contribution extends BaseModel {
  @column({ isPrimary: true })
  public id: number

  @column()
  public memberId: number

  @column()
  public month: number

  @column()
  public year: number

  @column()
  public amountFcfa: number

  @column()
  public paymentMethod: PaymentMethod

  @column()
  public paymentOperator: string | null

  @column()
  public phone: string | null

  @column()
  public transactionReference: string

  @column()
  public status: ContributionStatus

  @column.dateTime()
  public paidAt: DateTime | null

  @column()
  public notes: string | null

  @belongsTo(() => Member)
  public member: BelongsTo<typeof Member>

  @column.dateTime({ autoCreate: true })
  public createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  public updatedAt: DateTime
}
