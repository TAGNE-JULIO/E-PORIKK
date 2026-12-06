import BaseSchema from '@ioc:Adonis/Lucid/Schema'

export default class EventsSchema extends BaseSchema {
  protected tableName = 'events'

  public async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id')
      table.string('title', 255).notNullable()
      table.text('description').notNullable()
      table.string('location', 255).nullable()
      table.string('image_url', 500).nullable()
      table.date('event_date').notNullable()
      table.string('event_time', 5).nullable()   // HH:MM
      table.json('tags').nullable()
      table.enum('status', ['draft','published']).defaultTo('draft')
      table.timestamps(true, true)
    })
  }

  public async down() {
    this.schema.dropTableIfExists(this.tableName)
  }
}
