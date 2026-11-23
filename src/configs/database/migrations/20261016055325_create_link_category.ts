import type { Knex } from 'knex';
import { LINK_CATEGORY_TABLE, USER_TABLE } from '../database-constants';

export async function up(knex: Knex): Promise<void> {
  await knex.schema.createTable(LINK_CATEGORY_TABLE, (table) => {
    table.increments('id').notNullable().unique();
    table.string('name').notNullable();
    table
      .integer('created_by')
      .references('id')
      .inTable(USER_TABLE)
      .onDelete('CASCADE')
      .notNullable();
    table.timestamp('created_at').defaultTo(knex.fn.now()).notNullable();
    table.timestamp('updated_at').nullable();

    table.unique(['name', 'created_by']);
  });
}

export async function down(knex: Knex): Promise<void> {
  await knex.schema.dropTableIfExists(LINK_CATEGORY_TABLE);
}
