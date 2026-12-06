import BaseSchema from '@ioc:Adonis/Lucid/Schema'

export default class PublicationsSchema extends BaseSchema {
  protected tableName = 'publications'

  public async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id')
      table.enum('section', ['board','projects','goodies','achievements']).notNullable()
      table.date('event_date').notNullable()
      table.string('title', 255).notNullable()
      table.text('summary').notNullable()
      table.text('body').notNullable()
      table.string('image_url', 500).nullable()
      table.string('role', 100).nullable()
      table.json('tags').nullable()
      table.decimal('price', 12, 2).nullable()
      table.enum('status', ['draft','published']).defaultTo('draft')
      table.timestamps(true, true)
    })
  }

  public async down() {
    this.schema.dropTableIfExists(this.tableName)
  }
}
