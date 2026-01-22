#!/usr/bin/env node

import { Command } from 'commander';
import { initCommand } from './commands/init';

const program = new Command();

program
  .name('api-forge')
  .description('⚡ Forge production-ready API integration projects')
  .version('0.1.0');

program
  .command('init <project-name>')
  .description('Initialize a new API integration project')
  .option('-a, --auth <type>', 'Authentication type (oauth2, jwt, apikey)', 'oauth2')
  .option('--no-git', 'Skip git initialization')
  .action(initCommand);

program.parse();
