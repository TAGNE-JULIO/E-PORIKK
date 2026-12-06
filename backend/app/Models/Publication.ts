import { BaseModel, column } from '@ioc:Adonis/Lucid/Orm'
import { DateTime } from 'luxon'

export type PublicationSection = 'board' | 'projects' | 'goodies' | 'achievements'
export type PublicationStatus = 'draft' | 'published'

export default class Publication extends BaseModel {
  @column({ isPrimary: true })
  public id: number

  @column()
  public section: PublicationSection

  @column()
  public eventDate: string

  @column()
  public title: string

  @column()
  public summary: string

  @column()
  public body: string

  @column()
  public imageUrl: string | null

  @column()
  public role: string | null

  @column({
    prepare: (value: string[]) => JSON.stringify(value),
    consume: (value: unknown) => {
      if (Array.isArray(value)) return value as string[]
      if (typeof value === 'string') {
        try { return JSON.parse(value) } catch { return [] }
      }
      return []
    },
  })
  public tags: string[]

  @column()
  public price: number | null

  @column()
  public status: PublicationStatus

  @column.dateTime({ autoCreate: true })
  public createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  public updatedAt: DateTime
}
