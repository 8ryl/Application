import { Client, Collection, GatewayIntentBits, Partials, Events, REST, Routes, MessageFlags } from 'discord.js';

// Initializing enviroment variables from the dotenv file.

import 'dotenv/config';

// Importing default node modules to load other features.

import Path from 'path';
import System from 'fs';

// Creating a new Discord client instance with specific intentions.

const Application = new Client({
  intents: Object.values(GatewayIntentBits), // Gives access to FULL intentions.

  partials: [
    Partials.GuildMember,
    Partials.User,
  ],
});

const Rest = new REST({ version: "10" }).setToken(process.env.Key);

// An object for initializing and loading the commands.

Application.Commands = new Collection();

// Reads through the entire Commands directory to initialize the commands.

const Commands = [], Route = Path.join(process.cwd(), "Application/Commands");
const Packages = System.readdirSync(Route).filter(File => File.endsWith(".js"));

// Loops through the command modules to load every one of them into an object.

for (const Package of Packages) {
  const Command = (await import(`./Commands/${Package}`)).default;

  Application.Commands.set(Command.data.name, Command); Commands.push(Command.data.toJSON());
}

// Loads the available commands for the Bubble Gum Palace guild.

try {
  await Rest.put(Routes.applicationGuildCommands(
    process.env.Application, process.env.Server
  ), { body: Commands });
} catch (error) {
  console.error(error);
}

// Runs whenever a Command interaction was created by a user.

Application.on(Events.InteractionCreate, async function (Interaction) {
  if (
    !Interaction.isChatInputCommand()
  ) return 'Invalid Interaction';

  const Command = Application.Commands.get(Interaction.commandName);

  // Executes the given command, unless an error occurs.

  try {
    await Command.execute(Interaction);
  } catch (error) {
    await Interaction.reply({ content: "An error encountered while executing this command!", flags: MessageFlags.Ephemeral });
  }
});

// Runs when the application is logged on and ready.

Application.once(Events.ClientReady, async function (App) {
  console.log(`Logged in as ${App.user.displayName} successfully.`);
});

// Runs and finalizes in the application for Bubble Gum Palace.

Application.login(process.env.Key).catch(
  error => console.error(`Failed to login to Discord: ${error}`)
);