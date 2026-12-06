import BaseSchema from '@ioc:Adonis/Lucid/Schema'

export default class MembersSchema extends BaseSchema {
  protected tableName = 'members'

  public async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id')
      table.string('name', 150).notNullable()
      table.string('email', 255).notNullable().unique()
      table.string('phone', 30).nullable()
      table.string('role', 100).nullable()
      table.string('department', 100).nullable()
      table.string('image_url', 500).nullable()
      table.text('bio').nullable()
      table.enum('status', ['active','inactive']).defaultTo('active')
      table.timestamps(true, true)
    })
  }

  public async down() {
    this.schema.dropTableIfExists(this.tableName)
  }
}
