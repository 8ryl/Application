import { SlashCommandBuilder, PermissionFlagsBits, MessageFlags } from "discord.js";

export default {
  data: new SlashCommandBuilder()
    .setName("unrestrict")

    .setDescription("Unrestricts a user from the server.")
    .setDefaultMemberPermissions(PermissionFlagsBits.ModerateMembers)

    .addUserOption(
      Option => Option.setName("user").setRequired(true)
        .setDescription("The specified guild user to unrestrict.")
    )

    .addStringOption(
      Option => Option.setName('reason').setRequired(true)
        .setDescription('The specified reason for the restriction.')
    ),

  async execute(Interaction) {
    const Profile = Interaction.options.getMember("user");
    const Reason = Interaction.options.getString("reason");

    console.log(Interaction.member?.displayName || Interaction.user.displayName);

    // A guard statement checking whether the user is in this server.

    if (!Profile) return await Interaction.reply({
      content: "I couldn’t fetch that user", flags: MessageFlags.Ephemeral
    });

    // A guard statement checking whether the user is manageable by the bot.

    if (!Profile.manageable) return await Interaction.reply({
      content: "I cannot unrestrict that user due to role hierarchy.", flags: MessageFlags.Ephemeral
    });

    // A catch call to make sure no errors occur while trying to ban the user.

    try {
      await Profile.roles.remove(process.env.Restrict, Reason || "No reason provided.");

      // Gives out an immediate response after successfully restricting that user.

      await Interaction.reply({
        content: `Unrestricted ${Profile.displayName} from the server`, flags: MessageFlags.Ephemeral
      });
    } catch (error) {
      await Interaction.reply({
        content: `Couldn't unrestrict that user. Error: ${error.rawError.message}`, flags: MessageFlags.Ephemeral
      });
    }
  },
};
