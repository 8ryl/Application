import { SlashCommandBuilder, PermissionFlagsBits } from "discord.js";

export default {
  data: new SlashCommandBuilder()
    .setName("ping")

    .setDescription("Replies with the bot application's latency.")
    .setDefaultMemberPermissions(PermissionFlagsBits.Administrator),

  async execute(Interaction) {
    const Sent = await Interaction.reply({
      content: "Pinging, awaiting response.", withResponse: true
    });

    console.log(Interaction.member?.displayName || Interaction.user.displayName);

    const Roundtrip = Sent.resource.message.createdTimestamp - Interaction.createdTimestamp;
    const Websocket = Math.round(Interaction.client.ws.ping);

    await Interaction.editReply(
      `Pong! Round-trip latency: **${Roundtrip}ms**. WebSocket latency: **${Websocket}ms**.`
    );
  },
};
