import { SlashCommandBuilder, PermissionFlagsBits, MessageFlags } from "discord.js";

export default {
  data: new SlashCommandBuilder()
    .setName("timeout")

    .setDescription("Timeout a guild user for a specific duration amount.")
    .setDefaultMemberPermissions(PermissionFlagsBits.ModerateMembers)

    .addUserOption(
      Option => Option.setName("user").setRequired(true)
        .setDescription("The specified guild user to timeout.")
    )

    .addIntegerOption(
      Option => Option.setName("duration").setRequired(true)
        .setDescription("Duration of the timeout in minutes.")
    )

    .addStringOption(
      Option => Option.setName('reason').setRequired(true)
        .setDescription('The specified reason for the timeout.')
    ),

  async execute(Interaction) {
    const Profile = Interaction.options.getMember("user");

    const Duration = Interaction.options.getInteger("duration");
    const Reason = Interaction.options.getString('reason');

    console.log(Interaction.member?.displayName || Interaction.user.displayName);

    // A guard statement checking whether the user is in this server.

    if (!Profile) return await Interaction.reply({
      content: "I couldn’t find that user in this server.", flags: MessageFlags.Ephemeral
    });

    // A guard statement checking whether the user is manageable by the bot.

    if (!Profile.manageable) return await Interaction.reply({
      content: "I cannot timeout that user due to role hierarchy.", flags: MessageFlags.Ephemeral
    });

    // Formats the duration time to milliseconds.

    const Milliseconds = (Duration * 60) * 1000;

    // A catch call to make sure no errors occur while trying to timeout the user.

    try {
      await Profile.timeout(Milliseconds, Reason || "No reason provided.");

      // Gives out an immediate response after successfully timing out that user.

      await Interaction.reply({
        content: `${Profile.tag} has been timed out for **${Duration} minutes**.`, flags: MessageFlags.Ephemeral
      });
    } catch (error) {
      await Interaction.reply({
        content: `Couldn't timeout that user. Error: ${error.rawError.message}`, flags: MessageFlags.Ephemeral,
      });
    }
  },
};
