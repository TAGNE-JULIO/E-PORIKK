import BaseSchema from '@ioc:Adonis/Lucid/Schema'

export default class DonationsSchema extends BaseSchema {
  protected tableName = 'donations'

  public async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id')
      table.integer('amount_fcfa').unsigned().notNullable()
      table.string('label', 100).notNullable()
      table.enum('payment_method', ['card','mobile_money']).notNullable()
      table.string('stripe_session_id', 255).nullable()
      table.enum('status', ['pending','succeeded','failed']).defaultTo('pending')
      table.string('donor_name', 150).nullable()
      table.string('donor_email', 255).nullable()
      table.timestamps(true, true)
    })
  }

  public async down() {
    this.schema.dropTableIfExists(this.tableName)
  }
}
