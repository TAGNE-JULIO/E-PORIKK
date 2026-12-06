import BaseSchema from '@ioc:Adonis/Lucid/Schema'

export default class MembersAndContributionsSchema extends BaseSchema {
  public async up() {
    this.schema.alterTable('members', (table) => {
      table.string('first_name', 100).nullable()
      table.string('last_name', 100).nullable()
      table.string('matricule', 50).nullable().unique()
      table.string('birth_date', 30).nullable()
      table.string('level', 50).nullable()
      table.enum('sex', ['H', 'F']).nullable()
      table.string('password_hash', 255).nullable()
      table.boolean('membership_fee_paid').defaultTo(false)
      table.string('membership_token', 255).nullable()
      table.string('auth_token', 255).nullable()
    })

    this.schema.createTable('contributions', (table) => {
      table.increments('id')
      table.integer('member_id').unsigned().references('id').inTable('members').onDelete('CASCADE')
      table.integer('month').unsigned().notNullable()
      table.integer('year').unsigned().notNullable()
      table.integer('amount_fcfa').unsigned().notNullable().defaultTo(2000)
      table.enum('payment_method', ['mobile_money', 'card', 'cash']).notNullable().defaultTo('mobile_money')
      table.string('payment_operator', 50).nullable()
      table.string('phone', 30).nullable()
      table.string('transaction_reference', 100).notNullable().unique()
      table.enum('status', ['paid', 'pending', 'failed']).notNullable().defaultTo('paid')
      table.timestamp('paid_at', { useTz: true }).nullable()
      table.string('notes', 255).nullable()
      table.timestamps(true, true)
    })
  }

  public async down() {
    this.schema.dropTableIfExists('contributions')
    this.schema.alterTable('members', (table) => {
      table.dropColumns(
        'first_name',
        'last_name',
        'matricule',
        'birth_date',
        'level',
        'sex',
        'password_hash',
        'membership_fee_paid',
        'membership_token',
        'auth_token'
      )
    })
  }
}
