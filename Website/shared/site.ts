export const SITE_NAME = 'DiscordMute'
export const SITE_DESCRIPTION =
  'Free Among Us mod and Discord bot that auto mutes your voice channel during rounds, lets the living talk in meetings and keeps the dead muted.'
export const CANONICAL_ORIGIN = 'https://mute.yonn2222.com'
export const REDIRECT_HOSTS: readonly string[] = ['amongus-mute.yonn2222.com']
export const GITHUB_URL = 'https://github.com/YONN2222/AmongUs-DiscordMute'
export const DOWNLOAD_URL = `${GITHUB_URL}/releases/latest`
export const DOCS_URL = 'https://docs.mute.yonn2222.com'
export const DOCS_SELF_HOST_URL = `${DOCS_URL}/getting-started/self-host-setup`
export const DOCS_HOSTED_URL = `${DOCS_URL}/getting-started/hosted-setup`
export const DOCS_SETUP_PANEL_URL = `${DOCS_URL}/server-setup/setup-panel`
export const DOCS_FAQ_URL = `${DOCS_URL}/faq`
export const DEFAULT_HOSTED_BOT_CLIENT_ID = '1565436340114423808'
export const TOP_GG_URL = `https://top.gg/bot/${DEFAULT_HOSTED_BOT_CLIENT_ID}`

// View Channels, Send Messages, Manage Messages, Read Message History, Mute Members, Deafen Members, Manage Nicknames
export const HOSTED_BOT_PERMISSIONS = '146877440'

export function hostedInviteUrl(clientId: string): string {
  return `https://discord.com/oauth2/authorize?client_id=${encodeURIComponent(clientId)}&scope=bot+applications.commands&permissions=${HOSTED_BOT_PERMISSIONS}`
}
