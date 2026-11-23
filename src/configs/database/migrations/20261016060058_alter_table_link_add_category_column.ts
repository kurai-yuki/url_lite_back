import type { Knex } from 'knex';
import { LINK_CATEGORY_TABLE, LINK_TABLE } from '../database-constants';

export async function up(knex: Knex): Promise<void> {
  await knex.schema.alterTable(LINK_TABLE, (table) => {
    table
      .integer('category_id')
      .defaultTo(1)
      .references('id')
      .inTable(LINK_CATEGORY_TABLE)
      .onDelete('CASCADE')
      .notNullable();
  });
}

export async function down(knex: Knex): Promise<void> {
  await knex.schema.alterTable(LINK_TABLE, (table) => {
    table.dropColumn('category_id');
  });
}
