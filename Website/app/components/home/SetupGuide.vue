<script setup lang="ts">
import type { TabsItem, TimelineItem } from '@nuxt/ui'
import { ANALYTICS_EVENTS, trackAttrs } from '#shared/analytics'
import { DOCS_HOSTED_URL, DOCS_SELF_HOST_URL, DOCS_SETUP_PANEL_URL, DOWNLOAD_URL } from '#shared/site'

const BEPINEX_URL = 'https://builds.bepinex.dev/projects/bepinex_be/735/BepInEx-Unity.IL2CPP-win-x64-6.0.0-be.735%2B5fef357.zip'
const DEVELOPER_PORTAL_URL = 'https://discord.com/developers/applications'
const guideLink = (guide: string) => trackAttrs(ANALYTICS_EVENTS.guide, { guide })

const hosted = useHostedView()
const hostedClosed = computed(() => hosted.value.status !== 'available')
// Hosted is the default whenever it is open; self-hosting only leads while hosted is down.
const tab = ref(hostedClosed.value ? 'self' : 'hosted')
const selfHostAction = computed(() => [
  { label: hosted.value.cta.label, color: 'neutral' as const, variant: 'outline' as const, onClick: () => { tab.value = 'self' } },
])
const HOSTED_TAB: TabsItem = { label: 'Hosted', icon: 'i-lucide-cloud', value: 'hosted', slot: 'hosted' as const }
const SELF_TAB: TabsItem = { label: 'Self-host', icon: 'i-lucide-server', value: 'self', slot: 'self' as const }
const tabs = computed(() => (hostedClosed.value ? [SELF_TAB, HOSTED_TAB] : [HOSTED_TAB, SELF_TAB]))
const intro = computed(() =>
  hostedClosed.value
    ? `Self-hosting works today. ${hosted.value.headline}.`
    : 'The hosted bot is the quickest way to start. Prefer your own? You can self-host it too.',
)

type Step = TimelineItem & { where: string; whereIcon: string }
const SELF_STEPS: Step[] = [
  { title: 'Install BepInEx', avatar: { text: '1' }, where: 'Game PC', whereIcon: 'i-lucide-package', slot: 'bepinex' },
  { title: 'Add the mod', avatar: { text: '2' }, where: 'Game PC', whereIcon: 'i-lucide-package', slot: 'mod' },
  { title: 'Set up the bot', avatar: { text: '3' }, where: 'DiscordBot/config.json', whereIcon: 'i-lucide-file-cog', slot: 'bot' },
  { title: 'Create the secret and point the mod at the bot', avatar: { text: '4' }, where: 'BepInEx/DiscordMute/config.json', whereIcon: 'i-lucide-file-cog', slot: 'plugin' },
  { title: 'Start the bot and link', avatar: { text: '5' }, where: 'In game and Discord', whereIcon: 'i-brand-discord', slot: 'start' },
]
const HOSTED_STEPS: Step[] = [
  { title: 'Invite the bot', avatar: { text: '1' }, where: 'Discord', whereIcon: 'i-brand-discord', slot: 'invite' },
  { title: 'Install the mod', avatar: { text: '2' }, where: 'Game PC', whereIcon: 'i-lucide-package', slot: 'install' },
  { title: 'Run /setup', avatar: { text: '3' }, where: 'Manage Server', whereIcon: 'i-lucide-shield-check', slot: 'setup' },
  { title: 'Switch the mod to hosted', avatar: { text: '4' }, where: 'BepInEx/DiscordMute/config.json', whereIcon: 'i-lucide-file-cog', slot: 'hosted' },
]

const TIMELINE_UI = {
  item: 'gap-4 sm:gap-6',
  indicator: 'size-8 sm:size-10 bg-elevated ring ring-default text-highlighted font-semibold text-sm sm:text-[15px]',
  separator: 'bg-(--line) my-2 w-0.5 rounded-full',
  wrapper: 'min-w-0 pb-9 sm:pb-11 pt-0.5 sm:pt-1.5',
  title: 'mb-2 flex flex-wrap items-center gap-2.5 text-[19px] sm:text-[21px] font-semibold',
  description: 'text-[15px] leading-[1.65] text-muted',
}
</script>

<template>
  <SiteSection id="setup" title="Set it up" tight>
    <template #description>{{ intro }}</template>
    <UTabs
      v-reveal
      class="setup-tabs"
      :items="tabs"
      v-model="tab"
      :unmount-on-hide="false"
      :ui="{ list: 'tablist', trigger: 'tab-trigger', indicator: 'tab-indicator', leadingIcon: 'size-4', content: 'tab-content' }"
    >
      <template #trailing="{ item }">
        <UBadge v-if="item.value === 'hosted' && hostedClosed" color="neutral" variant="soft" size="sm" :label="hosted.badge" />
      </template>

      <template #self>
        <UTimeline orientation="vertical" color="neutral" size="xl" :items="SELF_STEPS" :default-value="-1" :ui="TIMELINE_UI">
          <template #title="{ item }">
            {{ item.title }}
            <UBadge color="neutral" variant="soft" :icon="(item as Step).whereIcon" :label="(item as Step).where" class="where" />
          </template>
          <template #bepinex-description>
            <p>
              Already using a mod that ships BepInEx? Skip this. Otherwise get the
              <ULink :to="BEPINEX_URL" rel="noopener" class="inline-link" v-bind="guideLink('bepinex')">64-bit BepInEx 6.0.0-be.735 (IL2CPP)</ULink> build. It
              works for Steam, Epic Games and the Microsoft Store. Extract it into your Among Us folder. itch.io builds are 32-bit
              and not supported.
            </p>
          </template>
          <template #mod-description>
            <p>
              Download the <ULink :to="DOWNLOAD_URL" rel="noopener" class="inline-link" v-bind="trackAttrs(ANALYTICS_EVENTS.download, { location: 'setup' })">latest release</ULink>, copy
              <code class="code">DiscordMute.dll</code> into <code class="code">BepInEx/plugins</code>, then start Among Us once
              and close it. That creates <code class="code">BepInEx/DiscordMute/config.json</code>.
            </p>
          </template>
          <template #bot-description>
            <p>
              In the <code class="code">DiscordBot</code> folder of the release, rename <code class="code">config.example.json</code>
              to <code class="code">config.json</code>. Create an application and bot in the
              <ULink :to="DEVELOPER_PORTAL_URL" rel="noopener" class="inline-link" v-bind="guideLink('developer-portal')">Discord Developer Portal</ULink>, and invite the bot with the <code class="code">bot</code> and
              <code class="code">applications.commands</code> scopes (permission integer
              <code class="code">146877440</code>). Then fill in the token and the application ID. Everything else is set in
              Discord with <code class="code">/setup</code>.
            </p>
<pre><code>{
  <span class="k">"token"</span>: <span class="s">"YOUR_BOT_TOKEN"</span>,
  <span class="k">"clientId"</span>: <span class="s">"YOUR_CLIENT_ID"</span>,
  <span class="k">"botIp"</span>: <span class="s">"localhost"</span>,
  <span class="k">"botPort"</span>: <span class="n">7264</span>,
  <span class="k">"databaseDialect"</span>: <span class="s">"sqlite"</span>
}</code></pre>
          </template>
          <template #plugin-description>
            <p>
              Start the bot once, run <code class="code">/setup</code> in your server and press <b>Create secret</b>. Paste the
              secret here. <code class="code">exe</code> points to <code class="code">start.bat</code> in the
              <code class="code">DiscordBot</code> folder, so the bot starts with the game.
            </p>
<pre><code>{
  <span class="k">"ip"</span>: <span class="s">"localhost"</span>,
  <span class="k">"botPort"</span>: <span class="n">7264</span>,
  <span class="k">"secret"</span>: <span class="s">"dmh_your-secret"</span>,
  <span class="k">"exe"</span>: <span class="s">"C:\\Path\\To\\DiscordBot\\start.bat"</span>
}</code></pre>
            <UAlert color="warning" variant="soft" icon="i-lucide-info" class="mt-3.5 tip">
              <template #description>
                Use <code class="code">\\</code> or <code class="code">/</code> in the path. A single backslash breaks the JSON,
                the mod falls back to the default secret and the bot rejects it.
              </template>
            </UAlert>
          </template>
          <template #start-description>
            <p>
              Host a lobby, online or LAN. The bot starts on its own through <code class="code">exe</code>. Everyone runs
              <code class="code">/link self</code>, sends their code in the lobby chat and joins the host's voice channel.
            </p>
            <p>Not sure it's connected? Run <code class="code">/testconnection</code> in Discord.</p>
          </template>
        </UTimeline>
        <UAlert color="neutral" variant="outline" icon="i-lucide-book-open" class="mt-2" :ui="{ icon: 'text-(--indigo-text)', description: 'text-[15px] text-muted' }">
          <template #description>
            Every config key is explained in the <ULink :to="DOCS_SELF_HOST_URL" rel="noopener" class="inline-link" v-bind="guideLink('self-host')">self-hosting guide</ULink>.
          </template>
        </UAlert>
      </template>

      <template #hosted>
        <UAlert
          v-if="hostedClosed"
          color="primary"
          variant="soft"
          icon="i-lucide-cloud"
          :title="hosted.headline"
          :description="hosted.body"
          :actions="selfHostAction"
          class="mb-10"
          :ui="{ root: 'p-5 items-center rounded-(--radius-card) bg-elevated text-highlighted', icon: 'size-7 text-(--accent-text)', title: 'text-[17px]' }"
        />
        <UTimeline orientation="vertical" color="neutral" size="xl" :items="HOSTED_STEPS" :default-value="-1" :ui="TIMELINE_UI" :class="{ 'opacity-75': hostedClosed }">
          <template #title="{ item }">
            {{ item.title }}
            <UBadge color="neutral" variant="soft" :icon="(item as Step).whereIcon" :label="(item as Step).where" class="where" />
          </template>
          <template #invite-description>
            <p>Add the DiscordMute bot to your server. There is no bot of your own to run.</p>
            <UButton v-if="hosted.inviteUrl" :to="hosted.inviteUrl" rel="noopener" size="lg" icon="i-brand-discord" :label="hosted.cta.label" class="mt-4" v-bind="trackAttrs(ANALYTICS_EVENTS.hostedCta, { location: 'setup' })" />
          </template>
          <template #install-description>
            <p>
              Already using a mod that ships BepInEx? Skip to the next part. Otherwise get the
              <ULink :to="BEPINEX_URL" rel="noopener" class="inline-link" v-bind="guideLink('bepinex')">64-bit BepInEx 6.0.0-be.735 (IL2CPP)</ULink> build
              and extract it into your Among Us folder. It works for Steam, Epic Games and the Microsoft Store.
            </p>
            <p>
              Then download the <ULink :to="DOWNLOAD_URL" rel="noopener" class="inline-link" v-bind="trackAttrs(ANALYTICS_EVENTS.download, { location: 'setup-hosted' })">latest release</ULink>, copy
              <code class="code">DiscordMute.dll</code> into <code class="code">BepInEx/plugins</code>, start Among Us once and close
              it. That creates <code class="code">BepInEx/DiscordMute/config.json</code>.
            </p>
          </template>
          <template #setup-description>
            <p>
              An admin runs <code class="code">/setup</code> in your server, presses <b>Create secret</b> and copies the secret. It is
              shown only once. The <ULink :to="DOCS_SETUP_PANEL_URL" rel="noopener" class="inline-link" v-bind="guideLink('setup-panel')">setup panel guide</ULink>
              explains every page of <code class="code">/setup</code> and the permissions the bot needs.
            </p>
          </template>
          <template #hosted-description>
            <p>Set <code class="code">mode</code> to <code class="code">hosted</code> and paste the secret.</p>
<pre><code>{
  <span class="k">"mode"</span>: <span class="s">"hosted"</span>,
  <span class="k">"secret"</span>: <span class="s">"your-server-secret"</span>
}</code></pre>
          </template>
        </UTimeline>
        <p class="mt-2">
          More detail in the <ULink :to="DOCS_HOSTED_URL" rel="noopener" class="inline-link" v-bind="guideLink('hosted')">hosted setup guide</ULink>.
        </p>
      </template>
    </UTabs>
  </SiteSection>
</template>

<style scoped>
.setup-tabs { display: block; }
.setup-tabs :deep(.tablist) { width: max-content; max-width: 100%; margin: 0 0 48px; padding: 4px; gap: 4px; border-radius: 8px; background: var(--surface); }
.setup-tabs :deep(.tab-trigger) { gap: 8px; height: 36px; padding: 0 16px; border-radius: 6px; color: var(--muted); font: 500 14px/1 var(--font-sans); flex: none; }
.setup-tabs :deep(.tab-trigger[data-state="active"]) { color: var(--text); }
.setup-tabs :deep(.tab-indicator) { background: var(--surface-2); border-radius: 6px; box-shadow: none; }
.setup-tabs :deep(.tab-content) { outline-offset: 6px; }
.setup-tabs :deep(.tab-content[data-state="active"]) { animation: tab-in .35s cubic-bezier(.2, .7, .2, 1); }
@keyframes tab-in { from { opacity: 0; translate: 0 8px; } }
.where { font-size: 12.5px; border-radius: 6px; overflow-wrap: anywhere; white-space: normal; }
.setup-tabs p { margin: 0; max-width: 68ch; }
.setup-tabs p + p { margin-top: 10px; }
.inline-link { color: var(--accent-text); font-weight: 500; }
.inline-link:hover { text-decoration: underline; }
pre { margin: 16px 0 0; padding: 18px 20px; border-radius: 10px; background: var(--code-bg); border: 1px solid var(--line); overflow-x: auto; font-family: var(--font-mono); font-size: 13.5px; line-height: 1.7; color: #d8d8de; }
pre .k { color: #ff8f93; }
pre .s { color: #8fe3b0; }
pre .n { color: #f5c26b; }
.tip { background: rgba(245, 181, 68, .07); color: #e9d6ad; }

@media (max-width: 760px) {
  .setup-tabs :deep(.tablist) { margin-bottom: 36px; }
  pre { font-size: 12.5px; padding: 14px; }
}
</style>
