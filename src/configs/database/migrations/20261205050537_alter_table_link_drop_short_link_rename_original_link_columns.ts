import type { Knex } from 'knex';
import { LINK_TABLE } from '../database-constants';

export async function up(knex: Knex): Promise<void> {
  await knex.schema.alterTable(LINK_TABLE, (table) => {
    table.dropColumn('short_link');
    table.renameColumn('original_link', 'url');
  });
}

export async function down(knex: Knex): Promise<void> {
  await knex.schema.alterTable(LINK_TABLE, (table) => {
    table.string('short_link').nullable();
    table.renameColumn('url', 'original_link');
  });
}
