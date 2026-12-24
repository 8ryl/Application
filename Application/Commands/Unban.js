import { SlashCommandBuilder, PermissionFlagsBits, MessageFlags } from "discord.js";

export default {
  data: new SlashCommandBuilder()
    .setName("unban")

    .setDescription("Unbans a user from the server.")
    .setDefaultMemberPermissions(PermissionFlagsBits.BanMembers)

    .addUserOption(
      Option => Option.setName("user").setRequired(true)
        .setDescription("The user to unban from the server.")
    )

    .addStringOption(
      Option => Option.setName("reason").setRequired(true)
        .setDescription("The reason for the unban.")
    ),

  async execute(Interaction) {
    const Profile = Interaction.options.getMember("user");
    const Reason = Interaction.options.getString("reason");

    // Guard statement checking if the user is in the server.
    if (!Profile) return await Interaction.reply({
      content: "I couldn’t fetch that user.", flags: MessageFlags.Ephemeral
    });

    console.log(Interaction.member?.displayName || Interaction.user.displayName);

    try {
      await Interaction.guild.bans.remove(Profile.id, Reason || "No reason provided.");

      await Interaction.reply({
        content: `Unbanned ${Profile.user.tag} from the server.`, flags: MessageFlags.Ephemeral
      });
    } catch (error) {
      await Interaction.reply({
        content: `Couldn't unban that user. Error: ${error.rawError?.message || error.message}`, flags: MessageFlags.Ephemeral
      });
    }
  },
};