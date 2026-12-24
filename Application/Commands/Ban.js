import { SlashCommandBuilder, PermissionFlagsBits, MessageFlags } from "discord.js";

export default {
  data: new SlashCommandBuilder()
    .setName("ban")

    .setDescription("Bans the guild user from the server.")
    .setDefaultMemberPermissions(PermissionFlagsBits.BanMembers)

    .addUserOption(
      Option => Option.setName("user").setRequired(true)
        .setDescription("The guild user to ban.")
    )

    .addStringOption(
      Option => Option.setName('reason').setRequired(true)
        .setDescription('The reason for the ban.')
    ),

  async execute(Interaction) {
    const Profile = Interaction.options.getMember("user");
    const Reason = Interaction.options.getString("reason");

    console.log(Interaction.member?.displayName || Interaction.user.displayName);

    // A guard statement checking whether the user is in this server.

    if (!Profile) return await Interaction.reply({
      content: "I couldn’t fetch that user", flags: MessageFlags.Ephemeral
    });

    // A guard statement checking whether the user is bannable by the bot.

    if (!Profile.bannable) return await Interaction.reply({
      content: "I cannot ban that user due to role hierarchy.", flags: MessageFlags.Ephemeral
    });

    // A catch call to make sure no errors occur while trying to ban the user.

    try {
      await Profile.ban({ reason: Reason || "No reason provided." });

      // Gives out an immediate response after successfully banning that user.

      await Interaction.reply({
        content: `Banned ${User.tag} from the server`, flags: MessageFlags.Ephemeral
      });
    } catch (error) {
      await Interaction.reply({
        content: `Couldn't ban that user. Error: ${error.rawError.message}`, flags: MessageFlags.Ephemeral
      });
    }
  },
};
