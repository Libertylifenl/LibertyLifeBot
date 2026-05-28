require('dotenv').config();

const {
    Client,
    GatewayIntentBits,
    PermissionsBitField,
    ChannelType,
    EmbedBuilder,
    ActionRowBuilder,
    StringSelectMenuBuilder,
    ButtonBuilder,
    ButtonStyle
} = require('discord.js');

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMembers,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent
    ]
});



// ======================
// CONFIG
// ======================

// MAIN DISCORD
const MAIN_GUILD_ID = '818412060047179787';
const WELCOME_CHANNEL_ID = '1243351993465045124';
const VERIFY_CHANNEL_ID = '1243350015536267295';
const BURGER_ROLE_ID = '1159609805942562817';

// SUPPORT DISCORD
const SUPPORT_GUILD_ID = '1245355400577159208';
const SUPPORT_WELCOME_CHANNEL_ID = '1245355402246488152';
const TICKET_CHANNEL_ID = '1245355403181555752';
const STAFF_ROLE_ID = '1245355401042722872';
const LOG_CHANNEL_ID = '1337060546670755882';



// ======================
// TICKET CATEGORIES
// ======================

const categories = {

    sollicitatie: {
        label: 'Staff Sollicitatie',
        emoji: '📋',
        categoryId: '1245355401730326539'
    },

    report: {
        label: 'Burger/Staff-Report',
        emoji: '🚨',
        categoryId: '1245355401730326540'
    },

    unban: {
        label: 'Unban Aanvraag',
        emoji: '🔓',
        categoryId: '1245355401730326541'
    },

    refund: {
        label: 'Refund Aanvraag',
        emoji: '💰',
        categoryId: '1245355401730326542'
    },

    gang: {
        label: 'Gang Aanvraag',
        emoji: '🔫',
        categoryId: '1292484102007820319'
    },

    algemeen: {
        label: 'Algemeen Vraag',
        emoji: '❓',
        categoryId: '1245355402246488148'
    },

    failrp: {
        label: 'FailRP',
        emoji: '⚠️',
        categoryId: '1337064612071215105'
    },

    development: {
        label: 'Development Vraag',
        emoji: '💻',
        categoryId: '1245355402246488149'
    }
};



// ======================
// BOT READY
// ======================

client.once('clientReady', async () => {

    console.log(`${client.user.tag} is online!`);

    // ======================
    // VERIFY PANEL
    // ======================

    const mainGuild = client.guilds.cache.get(MAIN_GUILD_ID);

    if (mainGuild) {

        const verifyChannel = mainGuild.channels.cache.get(VERIFY_CHANNEL_ID);

        if (verifyChannel) {

            const verifyEmbed = new EmbedBuilder()
                .setColor('#00d5ff')
                .setTitle('✅ LibertyLifeRP - Verificatie')
                .setDescription(`
Beste speler! Welkom bij LibertyLifeRP!

Voordat je toegang krijgt tot onze server vragen wij je om je account te verifiëren.

Klik hieronder op de knop om jezelf te verifiëren.
                `)
                .setFooter({ text: 'LibertyLifeRP' });

            const verifyButton = new ButtonBuilder()
                .setCustomId('verify_account')
                .setLabel('Verifieer Account')
                .setEmoji('✅')
                .setStyle(ButtonStyle.Success);

            const verifyRow = new ActionRowBuilder()
                .addComponents(verifyButton);

            await verifyChannel.send({
                embeds: [verifyEmbed],
                components: [verifyRow]
            });
        }
    }



    // ======================
    // TICKET PANEL
    // ======================

    const supportGuild = client.guilds.cache.get(SUPPORT_GUILD_ID);

    if (supportGuild) {

        const ticketChannel = supportGuild.channels.cache.get(TICKET_CHANNEL_ID);

        if (ticketChannel) {

            const embed = new EmbedBuilder()
                .setColor('#00d5ff')
                .setTitle('🎫 LibertyLifeRP Support')
                .setDescription(`
Welkom bij de officiële support van LibertyLifeRP.

Selecteer hieronder waarvoor je een ticket wilt openen.

Ons staffteam helpt je zo snel mogelijk verder.
                `)
                .setFooter({ text: 'LibertyLifeRP Support' });

            const menu = new StringSelectMenuBuilder()
                .setCustomId('ticket_select')
                .setPlaceholder('Selecteer een categorie')
                .addOptions([
                    {
                        label: 'Staff Sollicitatie',
                        value: 'sollicitatie',
                        emoji: '📋'
                    },

                    {
                        label: 'Burger/Staff-Report',
                        value: 'report',
                        emoji: '🚨'
                    },

                    {
                        label: 'Unban Aanvraag',
                        value: 'unban',
                        emoji: '🔓'
                    },

                    {
                        label: 'Refund Aanvraag',
                        value: 'refund',
                        emoji: '💰'
                    },

                    {
                        label: 'Gang Aanvraag',
                        value: 'gang',
                        emoji: '🔫'
                    },

                    {
                        label: 'Algemeen Vraag',
                        value: 'algemeen',
                        emoji: '❓'
                    },

                    {
                        label: 'FailRP',
                        value: 'failrp',
                        emoji: '⚠️'
                    },

                    {
                        label: 'Development Vraag',
                        value: 'development',
                        emoji: '💻'
                    }
                ]);

            const row = new ActionRowBuilder()
                .addComponents(menu);

            await ticketChannel.send({
                embeds: [embed],
                components: [row]
            });
        }
    }
});



// ======================
// WELCOME SYSTEM
// ======================

client.on('guildMemberAdd', async member => {

    // MAIN DISCORD
    if (member.guild.id === MAIN_GUILD_ID) {

        const welcomeChannel = member.guild.channels.cache.get(WELCOME_CHANNEL_ID);

        if (welcomeChannel) {

            await welcomeChannel.send('‎');

            const embed = new EmbedBuilder()
                .setColor('#ff00ff')
                .setTitle('LibertyLifeRP - Welkom')
                .setDescription(`
Welkom ${member} op LibertyLifeRP!

Wij wensen u een zeer aangenaam verblijf. Kijkt u vooral even rond.
                `)
                .setThumbnail(member.user.displayAvatarURL({ dynamic: true }))
                .setFooter({ text: 'LibertyLifeRP' });

            welcomeChannel.send({
                embeds: [embed]
            });
        }
    }



    // SUPPORT DISCORD
    if (member.guild.id === SUPPORT_GUILD_ID) {

        const supportWelcome = member.guild.channels.cache.get(SUPPORT_WELCOME_CHANNEL_ID);

        if (supportWelcome) {

            await supportWelcome.send('‎');

            const embed = new EmbedBuilder()
                .setColor('#00d5ff')
                .setTitle('LibertyLifeRP Support - Welkom')
                .setDescription(`
Welkom ${member} in de support Discord!

Wij wensen u een prettig verblijf en helpen u graag verder.
                `)
                .setThumbnail(member.user.displayAvatarURL({ dynamic: true }))
                .setFooter({ text: 'LibertyLifeRP Support' });

            supportWelcome.send({
                embeds: [embed]
            });
        }
    }
});



// ======================
// INTERACTIONS
// ======================

client.on('interactionCreate', async interaction => {

    // ======================
    // VERIFY BUTTON
    // ======================

    if (interaction.isButton()) {

        if (interaction.customId === 'verify_account') {

            const role = interaction.guild.roles.cache.get(BURGER_ROLE_ID);

            if (!role) {

                return interaction.reply({
                    content: '❌ Burger rol niet gevonden.',
                    ephemeral: true
                });
            }

            await interaction.member.roles.add(role);

            return interaction.reply({
                content: '✅ Je account is succesvol geverifieerd!',
                ephemeral: true
            });
        }
    }



    // ======================
    // TICKET MENU
    // ======================

    if (interaction.isStringSelectMenu()) {

        if (interaction.customId === 'ticket_select') {

            const selected = interaction.values[0];
            const data = categories[selected];

            const channel = await interaction.guild.channels.create({
                name: `ticket-${interaction.user.username}`,
                type: ChannelType.GuildText,
                parent: data.categoryId,

                permissionOverwrites: [

                    {
                        id: interaction.guild.id,
                        deny: [PermissionsBitField.Flags.ViewChannel]
                    },

                    {
                        id: interaction.user.id,
                        allow: [
                            PermissionsBitField.Flags.ViewChannel,
                            PermissionsBitField.Flags.SendMessages
                        ]
                    },

                    {
                        id: STAFF_ROLE_ID,
                        allow: [
                            PermissionsBitField.Flags.ViewChannel,
                            PermissionsBitField.Flags.SendMessages
                        ]
                    }
                ]
            });

            const closeButton = new ButtonBuilder()
                .setCustomId('close_ticket')
                .setLabel('Ticket Sluiten')
                .setEmoji('🔒')
                .setStyle(ButtonStyle.Danger);

            const row = new ActionRowBuilder()
                .addComponents(closeButton);

            const embed = new EmbedBuilder()
                .setColor('#00d5ff')
                .setTitle(`${data.emoji} ${data.label}`)
                .setDescription(`
Welkom ${interaction.user}

Een stafflid helpt je zo snel mogelijk verder.

📌 Categorie:
${data.label}
                `);

            await channel.send({
                content: `<@&${STAFF_ROLE_ID}>`,
                embeds: [embed],
                components: [row]
            });

            await interaction.reply({
                content: `✅ Ticket aangemaakt: ${channel}`,
                ephemeral: true
            });
        }
    }



// ======================
// CLOSE TICKET
// ======================

if (interaction.isButton()) {

    if (interaction.customId === 'close_ticket') {

        if (!interaction.member.roles.cache.has(STAFF_ROLE_ID)) {

            return interaction.reply({
                content: '❌ Alleen staffleden mogen tickets sluiten.',
                ephemeral: true
            });
        }

        // LOG KANAAL
        const logChannel = client.channels.cache.get(LOG_CHANNEL_ID);

        // TICKET MAKER OPHALEN
        const permission = interaction.channel.permissionOverwrites.cache
            .find(p => p.type === 1 && p.id !== interaction.guild.id);

        const ticketMaker =
            permission
                ? `<@${permission.id}>`
                : 'Onbekend';

        // LOG EMBED
        const logEmbed = new EmbedBuilder()
            .setColor('#00d5ff')
            .setTitle('🎫 Ticket Gesloten')
            .setDescription(`
Er is zojuist een ticket gesloten.

### Ticket informatie
• Ticket Naam: ${interaction.channel.name}
• Ticket Maker: ${ticketMaker}
• Gesloten door: ${interaction.user}
• Datum: <t:${Math.floor(Date.now() / 1000)}:F>
• Reden: Geen reden opgegeven!
            `)
            .setFooter({
                text: 'LibertyLifeRP Support'
            });

        // KNOP
        const transcriptButton = new ButtonBuilder()
            .setLabel('Ticket Transcript')
            .setStyle(ButtonStyle.Link)
            .setURL('https://discord.com');

        const row = new ActionRowBuilder()
            .addComponents(transcriptButton);

        // STUUR LOG
        if (logChannel) {

            await logChannel.send({
                embeds: [logEmbed],
                components: [row]
            });
        }

        // SLUIT BERICHT
        await interaction.reply({
            content: '🔒 Ticket wordt gesloten over 5 seconden...'
        });

        // DELETE CHANNEL
        setTimeout(() => {

            interaction.channel.delete().catch(() => {});

        }, 5000);
    }
}
});



client.login(process.env.TOKEN);