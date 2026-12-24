import { SlashCommandBuilder, PermissionFlagsBits, MessageFlags } from "discord.js";

export default {
  data: new SlashCommandBuilder()
    .setName("untimeout")

    .setDescription("Remove the timeout from a guild user.")
    .setDefaultMemberPermissions(PermissionFlagsBits.ModerateMembers)

    .addUserOption(
      Option => Option.setName("user").setRequired(true)
        .setDescription("The specified guild user to remove the timeout from.")
    )

    .addStringOption(
      Option => Option.setName('reason').setRequired(true)
        .setDescription('The specified reason for removing the timeout.')
    ),

  async execute(Interaction) {
    const Profile = Interaction.options.getMember("user");
    const Reason = Interaction.options.getString('reason');

    // A guard statement checking whether the user is in this server.

    console.log(Interaction.member?.displayName || Interaction.user.displayName);

    if (!Profile) return await Interaction.reply({
      content: "I couldn’t find that user in this server.", flags: MessageFlags.Ephemeral
    });

    // A guard statement checking whether the user is timed out.

    if (!Profile.isCommunicationDisabled()) {
      return await Interaction.reply({
        content: `${Profile.displayName} is not currently timed out.`, flags: MessageFlags.Ephemeral
      });
    }

    // A catch call to make sure no errors occur while trying to remove the timeout from the user.

    try {
      await Profile.timeout(null, Reason || "No reason provided.");

      // Gives out an immediate response after successfully timing out that user.

      await Interaction.reply({
        content: `Removed timeout from ${Profile.tag}.`, flags: MessageFlags.Ephemeral
      });
    } catch (error) {
      await Interaction.reply({
        content: `Couldn't remove the timeout from that user. Error: ${error.rawError.message}`, flags: MessageFlags.Ephemeral,
      });
    }
  },
};
