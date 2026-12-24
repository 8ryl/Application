import { SlashCommandBuilder, PermissionFlagsBits, MessageFlags } from "discord.js";

export default {
  data: new SlashCommandBuilder()
    .setName("restrict")

    .setDescription("Restricts the guild user from the server.")
    .setDefaultMemberPermissions(PermissionFlagsBits.ModerateMembers)

    .addUserOption(
      Option => Option.setName("user").setRequired(true)
        .setDescription("The guild user to restrict.")
    )

    .addStringOption(
      Option => Option.setName('reason').setRequired(true)
        .setDescription('The reason for the restriction.')
    ),

  async execute(Interaction) {
    const Profile = Interaction.options.getMember("user");
    const Reason = Interaction.options.getString("reason");

    console.log(Interaction.member?.displayName || Interaction.user.displayName);

    // A guard statement checking whether the user is in this server.

    if (!Profile) return await Interaction.reply({
      content: "I couldn’t fetch that user", flags: MessageFlags.Ephemeral
    });

    if (!Profile.manageable) return await Interaction.reply({
      content: "I cannot restrict that user due to role hierarchy.", flags: MessageFlags.Ephemeral
    });

    // A catch call to make sure no errors occur while trying to ban the user.

    try {
      // Keep ONLY roles the bot cannot remove

      const UnremovableRoles = Profile.roles.cache
        .filter(Role => !Role.editable)
        .map(Role => Role.id);

      await Profile.roles.set(
        [process.env.Restrict, ...UnremovableRoles], Reason || "No reason provided."
      );

      // Gives out an immediate response after successfully restricting that user.

      await Interaction.reply({
        content: `Restricted ${Profile.displayName} from the server`, flags: MessageFlags.Ephemeral
      });
    } catch (error) {
      await Interaction.reply({
        content: `Couldn't restrict that user. Error: ${error.rawError.message}`, flags: MessageFlags.Ephemeral
      });
    }
  },
};
