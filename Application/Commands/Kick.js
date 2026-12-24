import { SlashCommandBuilder, PermissionFlagsBits, MessageFlags } from "discord.js";

export default {
  data: new SlashCommandBuilder()
    .setName("kick")
    .setDescription("Kicks a user from the server.")
    .setDefaultMemberPermissions(PermissionFlagsBits.ModerateMembers)

    .addUserOption(
      Option => Option.setName("user").setRequired(true)
        .setDescription("The specified guild user to kick.")
    )

    .addStringOption(
      Option => Option.setName('reason').setRequired(true)
        .setDescription('The specified reason for the kick.')
    ),

  async execute(Interaction) {
    const User = Interaction.options.getUser("user");
    const Reason = Interaction.options.getString("reason");

    const Profile = await Interaction.guild.members.fetch(User.id);

    console.log(Interaction.member?.displayName || Interaction.user.displayName);

    // A guard statement checking whether the user is in this server.

    if (!Profile) return await Interaction.reply({
      content: "I couldn’t find that user in this server.", flags: MessageFlags.Ephemeral
    });

    // A guard statement checking whether the user is kickable by the bot.

    if (!Profile.kickable) return await Interaction.reply({
      content: "I cannot kick that user due to role hierarchy.", flags: MessageFlags.Ephemeral
    });

    // A catch call to make sure no errors occur while trying to kick the user.

    try {
      await Profile.kick(Reason || "No reason provided.");

      // Gives out an immediate response after successfully kicking that user.

      await Interaction.reply({
        content: `Kicked ${User.tag} from the server`, flags: MessageFlags.Ephemeral
      });
    } catch (error) {
      await Interaction.reply({
        content: `Couldn't kick that user. Error: ${error.rawError.message}`, flags: MessageFlags.Ephemeral
      });
    }
  },
};
