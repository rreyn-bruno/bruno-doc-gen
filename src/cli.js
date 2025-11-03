const { Command } = require('commander');
const { generateDocs } = require('./generator');
const path = require('path');

const program = new Command();

program
  .name('bruno-docs')
  .description('Generate HTML documentation from Bruno collections')
  .version('0.1.0');

program
  .command('generate')
  .description('Generate documentation from a Bruno collection')
  .argument('<collection-path>', 'Path to Bruno collection directory')
  .option('-o, --output <path>', 'Output directory', './docs')
  .option('-t, --theme <theme>', 'Theme (light|dark)', 'light')
  .option('--title <title>', 'Documentation title')
  .option('--bruno-url <url>', 'Git URL for "Fetch in Bruno" button')
  .action(async (collectionPath, options) => {
    try {
      await generateDocs({
        collectionPath: path.resolve(collectionPath),
        outputPath: path.resolve(options.output),
        theme: options.theme,
        title: options.title,
        brunoCollectionUrl: options.brunoUrl
      });
      console.log(`Documentation generated at: ${options.output}`);
    } catch (error) {
      console.error('Error generating documentation:', error.message);
      process.exit(1);
    }
  });

program.parse();

