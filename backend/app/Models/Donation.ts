import { BaseModel, column } from '@ioc:Adonis/Lucid/Orm'
import { DateTime } from 'luxon'

export default class Donation extends BaseModel {
  @column({ isPrimary: true })
  public id: number

  @column()
  public amountFcfa: number   // whole number (XAF zero-decimal)

  @column()
  public label: string        // e.g. "don", "adhésion"

  @column()
  public paymentMethod: 'card' | 'mobile_money'

  @column()
  public stripeSessionId: string | null

  @column()
  public status: 'pending' | 'succeeded' | 'failed'

  @column()
  public donorName: string | null

  @column()
  public donorEmail: string | null

  @column.dateTime({ autoCreate: true })
  public createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  public updatedAt: DateTime
}
