<script setup lang="ts">
import { CANONICAL_ORIGIN, DOCS_URL, DOWNLOAD_URL, GITHUB_URL, SITE_DESCRIPTION, TOP_GG_URL } from '#shared/site'
import { faqFor } from '~/content/faq'

const hosted = useHostedView()
const statsVisible = useStatsVisible()
const faq = computed(() => faqFor(hosted.value))

useSeoMeta({ title: 'Among Us Discord Bot and Auto Mute Mod', description: SITE_DESCRIPTION })
useSchemaOrg([
  defineSoftwareApp({
    name: 'DiscordMute',
    description: SITE_DESCRIPTION,
    url: CANONICAL_ORIGIN,
    applicationCategory: 'GameApplication',
    operatingSystem: 'Windows',
    offers: { price: 0, priceCurrency: 'USD' },
    downloadUrl: DOWNLOAD_URL,
    codeRepository: GITHUB_URL,
    license: 'https://www.gnu.org/licenses/gpl-3.0.html',
    sameAs: [GITHUB_URL, TOP_GG_URL, DOCS_URL],
  }),
  defineWebPage({ '@type': ['WebPage', 'FAQPage'] }),
  ...faq.value.map((entry) => defineQuestion({ name: entry.question, acceptedAnswer: entry.answer })),
])
</script>

<template>
  <div>
    <HomeHeroSection />
    <HomeCounterPanel v-if="statsVisible" />
    <HomeHowItWorks />
    <HomeFeatureGrid />
    <HomeSetupGuide />
    <HomeFaqList />
    <HomeCtaPanel />
  </div>
</template>
