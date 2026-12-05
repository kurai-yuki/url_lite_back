import type { Knex } from 'knex';
import { LINK_TABLE } from '../database-constants';

export async function up(knex: Knex): Promise<void> {
  await knex.schema.alterTable(LINK_TABLE, (table) => {
    table.string('name').nullable();
  });
}

export async function down(knex: Knex): Promise<void> {
  await knex.schema.alterTable(LINK_TABLE, (table) => {
    table.dropColumn('name');
  });
}
