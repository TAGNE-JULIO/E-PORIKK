import { BaseModel, column } from '@ioc:Adonis/Lucid/Orm'
import { DateTime } from 'luxon'

export default class Event extends BaseModel {
  @column({ isPrimary: true })
  public id: number

  @column()
  public title: string

  @column()
  public description: string

  @column()
  public location: string | null

  @column()
  public imageUrl: string | null

  @column()
  public eventDate: string   // ISO date YYYY-MM-DD

  @column()
  public eventTime: string | null  // HH:MM

  @column({
    prepare: (v: string[]) => JSON.stringify(v),
    consume: (v: unknown) => {
      if (Array.isArray(v)) return v as string[]
      if (typeof v === 'string') {
        try { return JSON.parse(v) } catch { return [] }
      }
      return []
    },
  })
  public tags: string[]

  @column()
  public status: 'draft' | 'published'

  @column.dateTime({ autoCreate: true })
  public createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  public updatedAt: DateTime
}
