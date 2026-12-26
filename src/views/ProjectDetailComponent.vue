<template>
  <div class="cs-page">
    <NotFoundComponent v-if="!project"/>
    <article v-else :key="project.id" class="cs">
      <!-- Contents rail, large screens only -->
      <nav class="cs-toc" :aria-label="$t('cs.contents')">
        <div class="cs-toc-in">
          <a v-for="(item, i) in tocItems" :key="item.id" :href="`#${item.id}`" :class="{ on: activeSection === item.id }" @click.prevent="scrollToSection(item.id)"><b>{{ pad(i) }}</b>{{ item.label }}</a>
          <button type="button" class="btn toc-present" @click="presenting = true"><svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><rect x="1.5" y="2.5" width="13" height="9" rx="2" stroke="currentColor" stroke-width="1.5"/><path d="M6.5 5.2v3.6L9.8 7z" fill="currentColor"/><path d="M5 14h6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>{{ $t('cs.presentShort') }}</button>
          <a v-if="project.demo" :href="project.demo.path" class="btn btn-big toc-demo">{{ $t('demo.cta') }} →</a>
          <a v-else-if="project.url_website" :href="project.url_website" target="_blank" rel="noopener" class="btn btn-big toc-demo">{{ $t('cs.visit') }} ↗</a>
        </div>
      </nav>

      <div class="cs-main">
        <!-- HEADER -->
        <header id="cs-overview" class="cs-top">
          <div class="hdr-row">
            <router-link :to="{ path: '/', hash: '#projects' }" class="cs-back">← {{ $t('cs.back') }}</router-link>
            <button type="button" class="btn present-btn" @click="presenting = true"><svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><rect x="1.5" y="2.5" width="13" height="9" rx="2" stroke="currentColor" stroke-width="1.5"/><path d="M6.5 5.2v3.6L9.8 7z" fill="currentColor"/><path d="M5 14h6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>{{ $t('cs.present') }}</button>
          </div>
          <p class="cs-lbl"><i aria-hidden="true"></i>{{ c('label') }}</p>
          <h1>{{ c('title')[0] }}<span class="grad">{{ c('title')[1] }}</span>{{ c('title')[2] }}</h1>
          <p class="cs-intro">{{ c('intro') }}</p>
          <template v-if="c('tldr')">
            <p class="readbar"><a href="#cs-result" class="chip-link" @click.prevent="scrollToSection('cs-result')">{{ $t('cs.jumpResult') }}<span aria-hidden="true">&nbsp;↓</span></a><a v-if="project.demo" :href="project.demo.path" class="chip-link">{{ $t('demo.cta') }}<span aria-hidden="true">&nbsp;▸</span></a></p>
            <p class="tldr-t">{{ $t('cs.tldr') }}</p>
            <dl class="tldr">
              <div v-for="(cell, i) in c('tldr')" :key="i" :class="{ res: i === c('tldr').length - 1 }"><dt>{{ cell[0] }}</dt><dd>{{ cell[1] }}</dd></div>
            </dl>
          </template>

          <div class="cs-hero">
            <div class="browser">
              <div class="bar" aria-hidden="true"><i></i><i></i><i></i><span>{{ heroUrl }}</span></div>
              <a v-if="project.demo" :href="project.demo.path" class="hero-shot"><img :src="demoShot" :alt="$t('home.demoAlt')" width="1600" height="1000"></a>
              <button v-else type="button" class="hero-shot" :aria-label="$t('gallery.open', { title: screenTitle(project.images[0]) })" @click="showImg(0)">
                <img :src="project.images[0].src" :alt="screenTitle(project.images[0])" v-bind="sizeAttrs(project.images[0].size)">
              </button>
            </div>
            <div class="cs-cta">
              <span v-if="project.demo"><b>{{ $t('cs.demoLead') }}</b> · {{ $t('cs.demoSub') }}</span>
              <span v-else><b>{{ $t('cs.siteLead') }}</b> · {{ domain(project.url_website) }}</span>
              <a v-if="project.demo" :href="project.demo.path" class="btn btn-big">{{ $t('demo.cta') }} →</a>
              <a v-else :href="project.url_website" target="_blank" rel="noopener" class="btn btn-big">{{ $t('cs.visit') }} ↗</a>
            </div>
            <p v-if="project.demo" class="cs-disclaimer">{{ $t('demo.disclaimer') }}</p>
          </div>
          <dl v-if="!c('tldr')" class="cs-meta" :class="{ m3: metaKeys.length === 3 }">
            <div v-for="key in metaKeys" :key="key" :class="{ res: key === 'result' }"><dt>{{ $t(`cs.meta.${key}`) }}</dt><dd>{{ c(`meta.${key}`) }}</dd></div>
          </dl>
        </header>

        <!-- 01 CONTEXT -->
        <section id="cs-context" class="cs-sec">
          <p class="num"><em>{{ num('cs-context') }}</em>{{ $t('cs.context') }}</p>
          <h2>{{ c('context.title') }}</h2>
          <p v-for="(para, i) in c('context.body')" :key="i" class="body">{{ para }}</p>
          <blockquote v-if="c('context.callout')" class="callout" data-aos="zoom-in">{{ c('context.callout') }}<small>{{ $t('cs.stake') }}</small></blockquote>
          <p v-if="c('context.cardsIntro')" class="cards-intro">{{ c('context.cardsIntro') }}</p>
          <div class="cards c4">
            <div v-for="(card, i) in c('context.cards')" :key="i" class="cs-card" data-aos="zoom-in" :data-aos-delay="i * 100">
              <span class="ctag" :class="`ctag-${card.tag}`">{{ $t(`cs.tags.${card.tag}`) }}</span>
              <h3>{{ card.title }}</h3>
              <p>{{ card.text }}</p>
            </div>
          </div>
        </section>

        <!-- SCOPE: what I did, with whom, constraints (optional) -->
        <section v-if="c('scope')" id="cs-scope" class="cs-sec">
          <p class="num"><em>{{ num('cs-scope') }}</em>{{ $t('cs.scope') }}</p>
          <h2>{{ c('scope.title') }}</h2>
          <div class="scope">
            <div v-for="(col, i) in c('scope.cols')" :key="i" class="cs-card" data-aos="zoom-in" :data-aos-delay="i * 100">
              <p class="scope-l">{{ col.label }}</p>
              <ul><li v-for="(item, j) in col.items" :key="j">{{ item }}</li></ul>
            </div>
          </div>
        </section>

        <!-- 02 DECISIONS -->
        <section id="cs-decisions" class="cs-sec">
          <p class="num"><em>{{ num('cs-decisions') }}</em>{{ $t('cs.decisions') }}</p>
          <h2>{{ c('decisions.title') }}</h2>
          <ol class="dec">
            <li v-for="(item, i) in c('decisions.items')" :key="i" class="d" data-aos="zoom-in">
              <span class="n" aria-hidden="true">{{ pad(i + 1) }}</span>
              <h3>{{ item.title }}</h3>
              <div class="d-txt" :class="{ cols3: item.observed }">
                <p v-if="item.observed" class="why"><b>{{ $t('cs.observed') }}</b>{{ item.observed }}</p>
                <p class="why"><b>{{ item.observed ? $t('cs.decision') : $t('cs.why') }}</b>{{ item.why }}</p>
                <p v-if="item.rejected" class="why rej"><b>{{ $t('cs.rejected') }}</b>{{ item.rejected }}</p>
              </div>
            </li>
          </ol>
        </section>

        <!-- 03 PROJECT SPECIFIC -->
        <section id="cs-third" class="cs-sec">
          <p class="num"><em>{{ num('cs-third') }}</em>{{ c('third.label') }}</p>
          <h2>{{ c('third.title') }}</h2>
          <p v-if="c('third.body')" class="body">{{ c('third.body') }}</p>
          <div v-if="c('third.metrics')" class="impact">
            <div v-for="(m, i) in c('third.metrics')" :key="i" class="m" data-aos="zoom-in" :data-aos-delay="i * 100"><strong>{{ m[0] }}</strong><span>{{ m[1] }}</span></div>
          </div>
          <div v-if="c('third.roles')" class="roles">
            <div v-for="(r, i) in c('third.roles')" :key="i" class="cs-card" data-aos="zoom-in" :data-aos-delay="i * 100">
              <span class="ctag" :class="`ctag-${r.tag}`">{{ r.label }}</span>
              <h3><span class="vh">{{ r.label }} : </span>{{ r.title }}</h3>
              <p>{{ r.text }}</p>
            </div>
          </div>
          <div v-else-if="c('third.verify')" class="verify" data-aos="zoom-in"><b>{{ c('third.verify.title') }}</b><p>{{ c('third.verify.text') }}</p></div>
          <ol v-if="c('third.steps')" class="steps3">
            <li v-for="(step, i) in c('third.steps')" :key="i" class="st" data-aos="zoom-in" :data-aos-delay="i * 100">
              <p class="k">{{ $t('cs.step', { n: i + 1 }) }}</p>
              <h3>{{ step.title }}</h3>
              <p>{{ step.text }}</p>
              <div v-if="(step.figs && step.figs.length) || (step.tags && step.tags.length)" class="fig">
                <span v-for="fig in step.figs" :key="fig[1]"><strong>{{ fig[0] }}</strong> {{ fig[1] }}</span>
                <span v-for="tag in step.tags" :key="tag">{{ tag }}</span>
              </div>
            </li>
          </ol>
          <ol v-if="c('third.questions')" class="qflow" data-aos="zoom-in">
            <li v-for="(q, i) in c('third.questions')" :key="i"><b>{{ pad(i + 1) }}</b><span>{{ q }}</span></li>
          </ol>
          <figure v-if="thirdImage" class="big" data-aos="zoom-in">
            <button type="button" class="browser zoomable" :aria-label="`${$t('gallery.open', { title: screenTitle(thirdImage) })}, ${domain(project.url_website)}`" @click="showImg(project.images.indexOf(thirdImage))">
              <span class="bar" aria-hidden="true"><i></i><i></i><i></i><span>{{ domain(project.url_website) }}</span></span>
              <img :src="thirdImage.src" :alt="screenTitle(thirdImage)" v-bind="sizeAttrs(thirdImage.size)" loading="lazy">
            </button>
            <figcaption>{{ c('third.caption') }}</figcaption>
          </figure>
          <!-- Unfate: V1 next to V2 -->
          <template v-if="project.evolution">
            <figure v-for="pair in project.evolution.pairs" :key="pair.key" class="ba-fig" data-aos="zoom-in">
              <div class="ba">
                <button type="button" class="side v1" :aria-label="$t('gallery.open', { title: evoTitle(pair.key, 'before') })" @click="showEvo(pair.key, 'before')"><b>{{ $t('case.evoBefore') }}</b><picture><source v-if="pair.zoomBefore" media="(max-width: 700px)" :srcset="pair.zoomBefore"><img :src="pair.before" :alt="evoTitle(pair.key, 'before')" width="1440" height="956" :style="zoomStyle(pair.zoomSizeBefore)" loading="lazy"></picture></button>
                <button type="button" class="side v2" :aria-label="$t('gallery.open', { title: evoTitle(pair.key, 'after') })" @click="showEvo(pair.key, 'after')"><b>{{ $t('case.evoAfter') }}</b><picture><source v-if="pair.zoomAfter" media="(max-width: 700px)" :srcset="pair.zoomAfter"><img :src="pair.after" :alt="evoTitle(pair.key, 'after')" width="1440" height="956" :style="zoomStyle(pair.zoomSizeAfter)" loading="lazy"></picture></button>
              </div>
              <p v-if="pair.zoomAfter" class="zoom-hint">{{ $t('cs.zoomHint') }}</p>
              <figcaption><strong>{{ $t(`projects.${project.id}.evolution.${pair.key}.title`) }}.</strong> {{ $t(`projects.${project.id}.evolution.${pair.key}.caption`) }}</figcaption>
            </figure>
          </template>
        </section>

        <!-- 04 SCREENS -->
        <section v-if="c('screens')" id="cs-screens" class="cs-sec">
          <p class="num"><em>{{ num('cs-screens') }}</em>{{ c('screens.label') }}</p>
          <h2>{{ c('screens.title') }}</h2>
          <p v-if="c('screens.body')" class="body">{{ c('screens.body') }}</p>
          <p class="hint">{{ $t('gallery.hint') }}</p>
          <div class="gal">
            <figure v-for="(img, i) in project.images" :key="img.key" data-aos="zoom-in" :data-aos-delay="(i % 3) * 100">
              <button type="button" class="gal-shot" :aria-label="$t('gallery.open', { title: screenTitle(img) })" @click="showImg(i)">
                <picture><source v-if="img.zoom" media="(max-width: 700px)" :srcset="imgFile(img, 'zoom')"><img :src="imgFile(img)" :alt="screenTitle(img)" :class="{ zoomed: img.zoom }" :style="zoomStyle(imgFile(img, 'zoomSize'))" loading="lazy"></picture>
              </button>
              <figcaption><strong>{{ screenTitle(img) }}</strong><template v-if="$te(`projects.${project.id}.screens.${img.key}.caption`, 'en')"> · {{ $t(`projects.${project.id}.screens.${img.key}.caption`) }}</template></figcaption>
            </figure>
          </div>
        </section>

        <!-- 05 METHOD -->
        <section v-if="c('how')" id="cs-method" class="cs-sec">
          <p class="num"><em>{{ num('cs-method') }}</em>{{ c('how.label') }}</p>
          <h2>{{ c('how.title') }}</h2>
          <ol class="how" data-aos="zoom-in">
            <li v-for="(step, i) in c('how.steps')" :key="i"><b>{{ pad(i + 1) }}</b><h3>{{ step.title }}</h3><p>{{ step.text }}</p></li>
          </ol>
        </section>

        <!-- 06 RESULT -->
        <section id="cs-result" class="cs-sec">
          <p class="num"><em>{{ num('cs-result') }}</em>{{ $t('cs.result') }}</p>
          <h2>{{ c('result.title') }}</h2>
          <p v-for="(para, i) in (c('result.body') || [])" :key="`rb${i}`" class="body">{{ para }}</p>
          <p v-if="c('result.body') && c('result.note')" class="note">{{ c('result.note') }}</p>
          <template v-if="c('result.metrics')">
            <div class="impact">
              <div v-for="(m, i) in c('result.metrics')" :key="i" class="m" data-aos="zoom-in" :data-aos-delay="i * 100"><strong>{{ m[0] }}</strong><span>{{ m[1] }}</span></div>
            </div>
            <p class="note">{{ c('result.note') }}</p>
          </template>
          <template v-else-if="c('result.quote')">
            <figure class="quote" data-aos="zoom-in">
              <blockquote>{{ c('result.quote')[0] }}<span class="grad">{{ c('result.quote')[1] }}</span>{{ c('result.quote')[2] }}</blockquote>
              <figcaption>{{ c('result.author') }}</figcaption>
            </figure>
            <div class="facts">
              <div v-for="(f, i) in c('result.facts')" :key="i" class="fact" data-aos="zoom-in" :data-aos-delay="i * 100"><b>{{ f[0] }}</b><span>{{ f[1] }}</span></div>
            </div>
          </template>
          <div class="retro" data-aos="zoom-in"><b>{{ $t('cs.retro') }}</b><p>{{ $t(`projects.${project.id}.sections.retro`) }}</p></div>
        </section>

        <!-- NEXT + CONTACT -->
        <div class="next" data-aos="zoom-in">
          <router-link :to="`/project/${next.id}`" class="nx">
            <span class="nx-text">
              <small>{{ $t('case.nextLabel') }}</small>
              <b>{{ displayName(next) }}</b>
              <span>{{ $t(`projects.${next.id}.hook`) }}</span>
              <em>{{ $t('cs.seeProject') }} →</em>
            </span>
            <img :src="($i18n.locale === 'en' && next.imgEn) || next.img" alt="" loading="lazy">
          </router-link>
          <div class="ct">
            <p class="ct-title">{{ $t('cs.contactA') }}<span class="grad">{{ $t('cs.contactB') }}</span></p>
            <p>{{ $t('case.contactText') }}</p>
            <div class="row">
              <router-link :to="{ path: '/', hash: '#contact' }" class="btn btn-big">{{ $t('about.cta') }}</router-link>
              <a :href="cvUrl" download class="btn btn-ghost">{{ $t('about.cv') }}</a>
            </div>
          </div>
        </div>
      </div>
    </article>
    <PresentationDeck v-if="presenting && project" :name="displayName(project)" :slides="slides" @close="presenting = false"/>
    <ScreenViewer :screens="viewerScreens" :index="index" :visible="visible" @hide="handleHide"/>
  </div>
</template>

<script>
// This project runs Vue 2 (beforeDestroy), but the lint config uses Vue 3 rules
/* eslint-disable vue/no-deprecated-destroyed-lifecycle */
import projects from '../db/projects'
import ScreenViewer from '../components/ScreenViewer.vue'
import PresentationDeck from '../components/PresentationDeck.vue'
import NotFoundComponent from './NotFoundComponent.vue'

export default {
  name: 'ProjectDetailComponent',
  components: { ScreenViewer, NotFoundComponent, PresentationDeck },
  data() {
    return {
      visible: false,
      presenting: false,
      index: 0,
      activeSection: 'cs-overview',
      scrollFrame: null,
      demoShots: { fr: require('@/assets/images/neon/unfate-demo.webp'), en: require('@/assets/images/neon/unfate-demo-en.webp') },
    }
  },
  computed: {
    project() {
      return projects.find(p => p.id === this.$route.params.id)
    },
    // Only the infos the project fills in (Unfate keeps three)
    metaKeys() {
      return ['role', 'period', 'client', 'scope', 'tools', 'type', 'result'].filter(key => this.c(`meta.${key}`))
    },
    next() {
      const i = projects.findIndex(p => p.id === this.project.id)
      return projects[(i + 1) % projects.length]
    },
    cvUrl() {
      return this.$i18n.locale === 'en' ? '/files/Gilbert-Trinidad-Resume.pdf' : '/files/Gilbert-Trinidad-CV.pdf'
    },
    demoShot() {
      return this.demoShots[this.$i18n.locale] || this.demoShots.fr
    },
    heroUrl() {
      return this.project.demo ? `gilbert-trinidad.com${this.project.demo.path.replace(/\/$/, '')}` : this.domain(this.project.url_website)
    },
    thirdImage() {
      const key = this.c('third.image')
      return key ? this.project.images.find(img => img.key === key) : null
    },
    // Slides of the presentation mode, built from the same content as the page
    slides() {
      const p = this.project
      const id = p.id
      const label = key => this.$t(key)
      const list = [{
        type: 'cover', num: '00', label: label('cs.overview'), title: this.c('title'), intro: this.c('intro'),
        chips: [['role', 'cs.meta.role'], ['tools', 'cs.meta.tools'], ['result', 'cs.meta.result']].filter(([k]) => this.c(`meta.${k}`)).map(([k, l]) => [this.$t(l), this.c(`meta.${k}`)]),
        img: p.demo ? this.demoShot : p.images[0].src,
        alt: p.demo ? this.$t('home.demoAlt') : this.screenTitle(p.images[0]),
      }, {
        type: 'context', num: this.num('cs-context'), label: label('cs.context'), title: this.c('context.title'), callout: this.c('context.callout'), cards: this.c('context.cards'),
      }, {
        type: 'decisions', num: this.num('cs-decisions'), label: label('cs.decisions'), title: this.c('decisions.title'), items: this.c('decisions.items'),
      }]
      const third = { num: this.num('cs-third'), label: this.c('third.label'), title: this.c('third.title') }
      if (p.evolution) {
        p.evolution.pairs.forEach(pair => list.push(Object.assign({}, third, {
          type: 'pair', before: pair.before, after: pair.after,
          altBefore: this.evoTitle(pair.key, 'before'), altAfter: this.evoTitle(pair.key, 'after'),
          caption: `${this.$t(`projects.${id}.evolution.${pair.key}.title`)}. ${this.$t(`projects.${id}.evolution.${pair.key}.caption`)}`,
        })))
      } else if (this.thirdImage) {
        list.push(Object.assign({}, third, { type: 'questions', questions: this.c('third.questions'), img: this.thirdImage.src, alt: this.screenTitle(this.thirdImage), caption: this.c('third.caption') }))
      } else {
        list.push(Object.assign({}, third, { type: 'steps', steps: this.c('third.steps') }))
      }
      if (this.c('screens')) list.push({
        type: 'screens', num: this.num('cs-screens'), label: this.c('screens.nav') || label('cs.screens'), title: this.c('screens.title'),
        images: p.images.slice(0, 3).map(img => ({ src: this.imgFile(img), title: this.screenTitle(img) })),
      })
      if (this.c('how')) list.push({
        type: 'how', num: this.num('cs-method'), label: label('cs.method'), title: this.c('how.title'), steps: this.c('how.steps'),
      })
      list.push({
        type: 'result', num: this.num('cs-result'), label: label('cs.result'), title: this.c('result.title'),
        metrics: this.c('result.metrics') || this.c('third.metrics'), quote: this.c('result.quote'), author: this.c('result.author'),
        retro: this.$t(`projects.${id}.sections.retro`),
      })
      return list
    },
    tocItems() {
      return [
        ['cs-overview', 'cs.overview'], ['cs-context', 'cs.context'], ['cs-scope', 'cs.scope', 'scope'], ['cs-decisions', 'cs.decisions'],
        ['cs-third', null], ['cs-screens', 'cs.screens', 'screens'], ['cs-method', 'cs.method', 'how'], ['cs-result', 'cs.result'],
      ].filter(([, , needs]) => !needs || this.c(needs))
        .map(([id, key]) => ({ id, label: id === 'cs-screens' && this.c('screens.nav') ? this.c('screens.nav') : key ? this.$t(key) : this.c('third.label') }))
    },
    viewerScreens() {
      if (!this.project) return []
      const screens = this.project.images.map(img => ({
        src: this.imgFile(img),
        title: this.screenTitle(img),
        caption: this.$te(`projects.${this.project.id}.screens.${img.key}.caption`, 'en') ? this.$t(`projects.${this.project.id}.screens.${img.key}.caption`) : '',
        device: img.device || 'desktop',
        url: this.domain(this.project.url_website),
      }))
      return screens.concat(this.evoScreens())
    },
  },
  watch: {
    '$route.params.id'() {
      this.visible = false
      this.presenting = false
      this.activeSection = 'cs-overview'
    },
  },
  mounted() {
    window.addEventListener('scroll', this.onScroll, { passive: true })
    this.$nextTick(this.updateActiveSection)
  },
  beforeDestroy() {
    window.removeEventListener('scroll', this.onScroll)
    cancelAnimationFrame(this.scrollFrame)
  },
  methods: {
    // Case study content of the current project (projects.<id>.cs), in the current language
    c(path) {
      const read = locale => path.split('.').reduce((node, part) => (node == null ? undefined : node[part]),
        (((this.$i18n.messages[locale] || {}).projects || {})[this.project.id] || {}).cs)
      const value = read(this.$i18n.locale)
      return value === undefined ? read('en') : value
    },
    pad(n) {
      return String(n).padStart(2, '0')
    },
    // Section number from its place in the contents (overview is 00)
    num(id) {
      return this.pad(this.tocItems.findIndex(item => item.id === id))
    },
    displayName(project) {
      return project.name === 'Melodie Yeremian' ? 'Mélodie Yeremian' : project.name
    },
    // Image file in the current language, when the screen exists in English too
    imgFile(img, kind = 'src') {
      return (this.$i18n.locale === 'en' && img[`${kind}En`]) || img[kind]
    },
    // Reserve the space of an image before it loads
    sizeAttrs(size) {
      return size ? { width: size[0], height: size[1] } : {}
    },
    // Same for the crops shown on phones, whose proportions differ from the full screen (used in the CSS below)
    zoomStyle(size) {
      return size ? { '--zoom-w': `${size[0]}px`, '--zoom-ratio': size[0] / size[1] } : null
    },
    screenTitle(img) {
      return this.$t(`projects.${this.project.id}.screens.${img.key}.title`)
    },
    domain(url) {
      return url ? url.replace(/^https?:\/\//, '').replace(/\/$/, '') : ''
    },
    scrollToSection(id) {
      const el = document.getElementById(id)
      if (!el) return
      const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
      el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
      // Move keyboard and screen reader focus to the section too
      if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1')
      el.focus({ preventScroll: true })
    },
    onScroll() {
      cancelAnimationFrame(this.scrollFrame)
      this.scrollFrame = requestAnimationFrame(this.updateActiveSection)
    },
    // The active entry is the last section whose top has passed a line 35% down the viewport
    updateActiveSection() {
      if (!this.project) return
      const line = window.innerHeight * 0.35
      let active = this.tocItems[0].id
      this.tocItems.forEach(item => {
        const el = document.getElementById(item.id)
        if (el && el.getBoundingClientRect().top <= line) active = item.id
      })
      this.activeSection = active
    },
    // V1/V2 images, appended after the screens in the viewer
    evoScreens() {
      const project = this.project
      if (!project.evolution) return []
      const list = []
      project.evolution.pairs.forEach(pair => {
        ['before', 'after'].forEach(side => list.push({
          id: `${pair.key}-${side}`,
          src: pair[side],
          title: this.evoTitle(pair.key, side),
          caption: this.$t(`projects.${project.id}.evolution.${pair.key}.caption`),
          device: 'desktop',
          url: '',
        }))
      })
      return list
    },
    evoTitle(key, side) {
      return `${this.$t(side === 'before' ? 'case.evoBefore' : 'case.evoAfter')} · ${this.$t(`projects.${this.project.id}.evolution.${key}.title`)}`
    },
    showEvo(key, side) {
      const i = this.evoScreens().findIndex(screen => screen.id === `${key}-${side}`)
      this.showImg(this.project.images.length + i)
    },
    showImg(index) {
      this.index = index
      this.visible = true
    },
    handleHide() {
      this.visible = false
    },
  },
}
</script>

<style scoped>
.cs-page {
  --bg: #0D0B17; --card: rgba(28, 22, 48, .72); --line: rgba(255, 255, 255, .08);
  --muted: #CDC9E7; --dim: #8F8AB5; --violet: #A64BEB; --lilac: #C58CF2; --sky: #8FB0FF;
  --grad: linear-gradient(90deg, #B865F2 0%, #A15CEF 50%, #6E8BFF 100%);
  background: var(--bg);
  color: #fff;
  font-family: Urbanist, system-ui, sans-serif;
  -webkit-font-smoothing: antialiased;
  overflow-x: clip;
  padding-bottom: 40px;
}
.cs-page *, .cs-page h1, .cs-page h2, .cs-page h3, .cs-page p, .cs-page span, .cs-page a, .cs-page li, .cs-page button { font-family: Urbanist, system-ui, sans-serif; }
.grad { background: var(--grad); -webkit-background-clip: text; background-clip: text; color: transparent; }
button { background: none; border: 0; padding: 0; color: inherit; cursor: zoom-in; text-align: left; }
ol { list-style: none; padding: 0; margin: 0; }

.cs { max-width: 1240px; margin: 0 auto; padding: 0 32px; display: grid; grid-template-columns: minmax(0, 1fr); }
@media (min-width: 1280px) {
  .cs { max-width: 1440px; grid-template-columns: 170px minmax(0, 1fr); gap: 56px; }
}

/* contents rail */
.cs-toc { display: none; }
@media (min-width: 1280px) {
  .cs-toc { display: block; }
  .cs-toc-in { position: sticky; top: 120px; display: flex; flex-direction: column; gap: 4px; padding-top: 110px; }
  .cs-toc a { display: flex; gap: 10px; align-items: center; padding: 8px 10px; border-radius: 10px; font-size: 13px; font-weight: 700; color: var(--dim); text-decoration: none; transition: color .2s ease, background .2s ease; }
  .cs-toc a b { font-size: 11px; letter-spacing: .1em; color: var(--dim); }
  .cs-toc a:hover { color: #fff; }
  .cs-toc a.on { background: rgba(149, 53, 215, .18); color: #fff; box-shadow: inset 2px 0 0 var(--violet); }
  .cs-toc a.on b { color: var(--sky); }
  .cs-toc .toc-present { margin-top: 18px; font-size: 11px; padding: 10px; }
  .cs-toc a.toc-demo { margin-top: 10px; justify-content: center; padding: 12px 10px; font-size: 11px; color: #fff; letter-spacing: .06em; }
  .cs-toc a.toc-demo:hover { color: #fff; }
}
.cs-main { min-width: 0; max-width: 1180px; }

/* buttons */
.btn { display: inline-flex; align-items: center; justify-content: center; gap: 10px; border-radius: 999px; font-weight: 800; letter-spacing: .06em; text-transform: uppercase; font-size: 13px; padding: 12px 22px; border: 1px solid rgba(181, 110, 240, .45); background: rgba(52, 34, 92, .55); color: #fff; white-space: nowrap; text-decoration: none; cursor: pointer; }
.btn-big { font-size: 14px; padding: 15px 26px; border: 1px solid rgba(200, 190, 255, .55); background: radial-gradient(130% 150% at 85% 80%, #6E8BFF 0%, #9535D7 48%, #8A2FCB 100%); box-shadow: inset 0 2px 0 rgba(255, 255, 255, .35), inset 0 -6px 18px rgba(60, 20, 120, .45), 0 10px 50px rgba(79, 107, 255, .3), 0 0 70px rgba(149, 53, 215, .4); }
.btn-ghost { background: transparent; border-color: rgba(255, 255, 255, .18); }
.btn:focus-visible, .cs-page a:focus-visible, .cs-page button:focus-visible { outline: 2px solid #fff; outline-offset: 4px; }

/* header */
.cs-top { position: relative; padding-top: 40px; scroll-margin-top: 110px; }
.cs-top::before { content: ""; position: absolute; left: 50%; top: -180px; width: min(1100px, 100vw); height: 700px; transform: translateX(-50%); background: radial-gradient(closest-side, rgba(149, 53, 215, .35), rgba(110, 139, 255, .1) 55%, transparent); pointer-events: none; }
.hdr-row { position: relative; display: flex; align-items: center; justify-content: space-between; gap: 20px; }
.btn svg { width: 16px; height: 16px; flex: none; }
.present-btn { box-shadow: inset 0 1px 0 rgba(255, 255, 255, .12), 0 0 24px rgba(166, 75, 235, .25); }
.present-btn:hover { border-color: rgba(200, 190, 255, .8); }
.cs-back { position: relative; font-size: 14px; font-weight: 700; color: var(--dim); text-decoration: none; }
.cs-back:hover { color: #fff; }
.cs-lbl { position: relative; margin-top: 34px; display: flex; gap: 10px; align-items: center; font-size: 12px; font-weight: 800; letter-spacing: .18em; text-transform: uppercase; color: var(--sky); }
.cs-lbl i { flex: none; width: 7px; height: 7px; border-radius: 2px; background: var(--sky); box-shadow: 0 0 10px var(--sky); }
h1 { position: relative; font-size: 62px; line-height: 1.05; font-weight: 800; margin-top: 18px; letter-spacing: -.01em; max-width: 1000px; }
.cs-intro { position: relative; margin-top: 22px; font-size: 21px; line-height: 1.6; color: var(--muted); font-weight: 500; max-width: 820px; }
.cs-meta { position: relative; margin: 44px 0 0; display: grid; grid-template-columns: repeat(3, 1fr); border: 1px solid var(--line); border-radius: 22px; overflow: hidden; background: rgba(27, 21, 45, .55); }
.cs-meta div { padding: 22px 24px; border-right: 1px solid var(--line); border-bottom: 1px solid var(--line); }
.cs-meta div:nth-child(3n) { border-right: none; }
.cs-meta div:nth-child(n+4) { border-bottom: none; }
.cs-meta dt { font-size: 11px; letter-spacing: .18em; text-transform: uppercase; color: var(--dim); font-weight: 800; margin-bottom: 8px; }
.cs-meta dd { margin: 0; font-size: 16px; font-weight: 600; line-height: 1.45; color: #EEEAF7; }
.cs-meta .res dd { background: var(--grad); -webkit-background-clip: text; background-clip: text; color: transparent; font-weight: 800; }

.cs-hero { position: relative; margin-top: 44px; }
.browser { display: block; width: 100%; border-radius: 18px; overflow: hidden; background: #1A1430; border: 1px solid rgba(255, 255, 255, .14); box-shadow: 0 40px 90px rgba(0, 0, 0, .55), 0 0 120px rgba(149, 53, 215, .3); }
.bar { height: 36px; display: flex; align-items: center; gap: 7px; padding: 0 14px; background: rgba(255, 255, 255, .04); border-bottom: 1px solid rgba(255, 255, 255, .08); }
.bar i { width: 10px; height: 10px; border-radius: 50%; background: rgba(255, 255, 255, .18); }
.bar span { margin-left: 14px; font-size: 12px; font-weight: 600; color: var(--dim); background: rgba(0, 0, 0, .25); padding: 4px 14px; border-radius: 8px; }
.browser img, .hero-shot { display: block; width: 100%; }
.browser img { height: auto; }
a.hero-shot img { height: auto; }
.cs-cta { position: relative; z-index: 2; width: max-content; max-width: 100%; margin: -30px auto 0; display: flex; gap: 14px; align-items: center; padding: 10px 10px 10px 24px; border-radius: 999px; background: rgba(13, 11, 23, .9); border: 1px solid rgba(181, 110, 240, .45); -webkit-backdrop-filter: blur(8px); backdrop-filter: blur(8px); box-shadow: 0 20px 50px rgba(0, 0, 0, .5); font-size: 15px; font-weight: 600; color: var(--muted); }
.cs-cta b { color: #fff; }
.cs-disclaimer { margin: 18px auto 0; max-width: 760px; text-align: center; font-size: 13px; line-height: 1.55; color: var(--dim); }

/* sections */
/* Adds up with the global scroll-padding-top (90px, App.vue): sections stop 60px from the top */
.cs-sec { padding-top: 140px; scroll-margin-top: -30px; }
.num { display: flex; align-items: center; gap: 14px; font-size: 13px; font-weight: 800; letter-spacing: .2em; text-transform: uppercase; color: var(--sky); }
.num em { font-style: normal; padding: 6px 10px; border-radius: 10px; background: rgba(110, 139, 255, .14); color: #B9CCFF; letter-spacing: .1em; }
h2 { font-size: 42px; line-height: 1.12; font-weight: 800; margin-top: 18px; max-width: 860px; }
.body { margin-top: 22px; font-size: 18px; line-height: 1.7; color: var(--muted); font-weight: 500; max-width: 760px; }
.body + .body { margin-top: 14px; }
.hint { margin-top: 14px; color: var(--dim); font-size: 14px; font-weight: 600; }
.callout { margin: 40px 0 0; padding: 30px 34px; border-radius: 22px; border-left: 3px solid var(--violet); background: linear-gradient(90deg, rgba(149, 53, 215, .18), rgba(27, 21, 45, .2)); font-size: 24px; line-height: 1.45; font-weight: 700; max-width: 900px; }
.callout small { display: block; margin-top: 12px; font-size: 13px; font-weight: 700; color: var(--dim); letter-spacing: .1em; text-transform: uppercase; }

.cards { display: grid; gap: 18px; margin-top: 40px; }
.c4 { grid-template-columns: repeat(4, 1fr); }
.cs-card { padding: 26px 24px 28px; border-radius: 22px; border: 1px solid var(--line); background: var(--card); }
.ctag { display: inline-block; font-size: 11px; font-weight: 800; letter-spacing: .14em; text-transform: uppercase; padding: 5px 10px; border-radius: 8px; margin-bottom: 16px; }
.ctag-frein { background: rgba(181, 110, 240, .16); color: #E2C2FA; }
.ctag-offre, .ctag-besoin { background: rgba(110, 139, 255, .16); color: #B9CCFF; }
.ctag-contrainte { background: rgba(144, 255, 188, .13); color: #AFFFD0; }
.cs-card h3 { font-size: 20px; font-weight: 800; line-height: 1.25; margin-bottom: 8px; }
.cs-card p { font-size: 15px; line-height: 1.55; color: var(--muted); font-weight: 500; }

.vh { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; border: 0; }
.cs-sec:focus, .cs-top:focus { outline: none; }
.readbar { position: relative; display: flex; flex-wrap: wrap; gap: 10px; margin-top: 24px; }
.chip-link { display: inline-flex; align-items: center; min-height: 40px; padding: 8px 16px; border-radius: 999px; border: 1px solid rgba(255, 255, 255, .16); font-size: 14px; font-weight: 700; color: #E2C2FA; text-decoration: none; background: rgba(255, 255, 255, .03); }
.chip-link:hover { border-color: rgba(226, 194, 250, .7); }
.tldr { position: relative; margin: 12px 0 0; display: grid; grid-template-columns: repeat(4, 1fr); border: 1px solid var(--line); border-radius: 22px; background: rgba(27, 21, 45, .7); }
.tldr-t { position: relative; margin-top: 34px; font-size: 12px; font-weight: 900; letter-spacing: .18em; text-transform: uppercase; color: var(--sky); }
.tldr div { padding: 20px 24px 22px; border-right: 1px solid var(--line); }
.tldr div:last-child { border-right: 0; }
.tldr dt { font-size: 11px; letter-spacing: .16em; text-transform: uppercase; color: var(--dim); font-weight: 800; margin-bottom: 8px; }
.tldr dd { margin: 0; font-size: 15px; font-weight: 600; line-height: 1.45; color: #EEEAF7; }
.tldr .res dd { color: #C9D7FF; font-weight: 800; }
.scope, .roles { margin-top: 36px; display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }
.scope-l { font-size: 11px; letter-spacing: .16em; text-transform: uppercase; color: var(--dim); font-weight: 800; }
.scope ul { list-style: none; margin: 12px 0 0; padding: 0; display: grid; gap: 8px; }
.scope li { font-size: 15px; line-height: 1.5; color: #E8E3F5; font-weight: 500; }
.roles { margin-top: 28px; }
.ctag-decide { background: rgba(181, 110, 240, .18); color: #E2C2FA; }
.ctag-execute { background: rgba(143, 176, 255, .16); color: #C9D7FF; }
.ctag-check { background: rgba(144, 255, 188, .13); color: #AFFFD0; }
.dec { margin-top: 44px; display: grid; gap: 16px; }
.d { display: grid; grid-template-columns: 70px 1fr 1.1fr; gap: 28px; align-items: start; padding: 28px 30px; border-radius: 22px; border: 1px solid var(--line); background: var(--card); }
.d .n { font-size: 34px; font-weight: 900; line-height: 1; background: var(--grad); -webkit-background-clip: text; background-clip: text; color: transparent; }
.d h3 { font-size: 21px; font-weight: 800; line-height: 1.3; }
.d .why { font-size: 15px; line-height: 1.6; color: var(--muted); font-weight: 500; }
.d .rej { margin-top: 14px; }
.d .d-txt.cols3 { grid-column: 2 / -1; display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }
.d .d-txt.cols3 .rej { margin-top: 0; }
.d .why b { display: block; font-size: 11px; letter-spacing: .16em; text-transform: uppercase; color: var(--dim); margin-bottom: 6px; }

.steps3 { margin-top: 44px; display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px; }
.st { padding: 28px 26px; border-radius: 22px; border: 1px solid var(--line); background: var(--card); }
.st .k { font-size: 12px; font-weight: 800; letter-spacing: .16em; text-transform: uppercase; color: var(--sky); margin-bottom: 12px; }
.st h3 { font-size: 22px; font-weight: 800; margin-bottom: 10px; }
.st p { font-size: 15px; line-height: 1.6; color: var(--muted); font-weight: 500; }
.st .fig { margin-top: 18px; display: flex; flex-wrap: wrap; gap: 8px; }
.st .fig span { font-size: 13px; font-weight: 700; padding: 6px 10px; border-radius: 10px; background: rgba(255, 255, 255, .05); border: 1px solid var(--line); color: var(--muted); }
.st .fig strong { color: #fff; }

.qflow { margin-top: 44px; display: grid; grid-template-columns: repeat(5, 1fr); gap: 12px; }
.qflow li { padding: 20px 18px; border-radius: 18px; border: 1px solid var(--line); background: var(--card); }
.qflow b { display: block; font-size: 12px; font-weight: 900; letter-spacing: .14em; color: var(--sky); margin-bottom: 10px; }
.qflow span { font-size: 17px; font-weight: 700; line-height: 1.35; }

figure { margin: 40px 0 0; }
figcaption { margin-top: 14px; font-size: 14px; line-height: 1.55; color: var(--dim); font-weight: 500; max-width: 820px; }
figcaption strong { color: var(--muted); }
.big .browser { box-shadow: 0 30px 70px rgba(0, 0, 0, .45); }

.ba-fig { margin-top: 48px; }
.ba { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; }
.ba .side { display: block; width: 100%; }
.ba .side b { display: inline-block; margin-bottom: 12px; font-size: 12px; font-weight: 800; letter-spacing: .16em; text-transform: uppercase; padding: 6px 12px; border-radius: 999px; }
.ba .v1 b { background: rgba(255, 255, 255, .08); color: var(--muted); }
.ba .v2 b { background: linear-gradient(90deg, rgba(149, 53, 215, .5), rgba(110, 139, 255, .5)); color: #fff; }
.ba img { display: block; width: 100%; height: auto; border-radius: 14px; border: 1px solid rgba(255, 255, 255, .1); transition: transform .3s ease; }
.ba .v2 img { box-shadow: 0 0 60px rgba(149, 53, 215, .35); }
.ba .side:hover img { transform: translateY(-3px); }

.gal { margin-top: 36px; display: grid; grid-template-columns: repeat(3, 1fr); gap: 22px 18px; }
.gal figure { margin: 0; }
.gal-shot { display: block; width: 100%; border-radius: 14px; overflow: hidden; border: 1px solid rgba(255, 255, 255, .1); background: #1A1430; }
.gal-shot img { display: block; width: 100%; aspect-ratio: 16 / 10; object-fit: cover; object-position: top; transition: transform .3s ease; }
.gal-shot:hover img { transform: scale(1.02); }
.gal figcaption { margin-top: 10px; font-size: 13px; }

.how { margin-top: 44px; display: grid; grid-template-columns: repeat(4, 1fr); border: 1px solid var(--line); border-radius: 22px; overflow: hidden; }
.how li { padding: 28px 24px; border-right: 1px solid var(--line); background: rgba(27, 21, 45, .45); }
.how li:last-child { border-right: none; }
.how b { display: block; font-size: 12px; font-weight: 900; letter-spacing: .16em; color: var(--sky); margin-bottom: 14px; }
.how h3 { font-size: 19px; font-weight: 800; margin-bottom: 8px; }
.how p { font-size: 14.5px; line-height: 1.55; color: var(--muted); font-weight: 500; }

.cards-intro { margin-top: 36px; font-size: 16px; line-height: 1.55; color: var(--muted); font-weight: 600; font-style: italic; }
.cards-intro + .cards { margin-top: 18px; }
.verify { margin-top: 28px; padding: 28px 30px; border-radius: 22px; border: 1px solid rgba(143, 176, 255, .3); background: rgba(110, 139, 255, .08); display: grid; grid-template-columns: 200px 1fr; gap: 30px; align-items: start; }
.verify b { font-size: 12px; font-weight: 900; letter-spacing: .18em; text-transform: uppercase; color: var(--sky); }
.verify p { font-size: 17px; line-height: 1.6; color: #EEEAF7; font-weight: 500; }
.zoom-hint { display: none; }
.ba picture { display: block; }
.impact { margin-top: 44px; display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px; }
.m { padding: 34px 28px; border-radius: 24px; border: 1px solid rgba(181, 110, 240, .3); background: radial-gradient(90% 90% at 20% 0%, rgba(149, 53, 215, .28), transparent 70%), var(--card); }
.m strong { display: block; font-size: 64px; font-weight: 900; line-height: 1; background: var(--grad); -webkit-background-clip: text; background-clip: text; color: transparent; }
.m span { display: block; margin-top: 12px; font-size: 16px; font-weight: 600; color: #EEEAF7; line-height: 1.45; }
.note { margin-top: 22px; font-size: 14px; color: var(--dim); font-weight: 600; }

.quote { margin-top: 44px; padding: 40px; border-radius: 24px; border: 1px solid rgba(181, 110, 240, .3); background: radial-gradient(90% 120% at 10% 0%, rgba(149, 53, 215, .25), transparent 70%), var(--card); }
.quote blockquote { margin: 0; font-size: 28px; line-height: 1.4; font-weight: 700; max-width: 900px; }
.quote figcaption { margin-top: 18px; font-size: 14px; font-weight: 700; color: var(--dim); letter-spacing: .04em; }
.facts { margin-top: 18px; display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px; }
.fact { padding: 24px; border-radius: 20px; border: 1px solid var(--line); background: var(--card); }
.fact b { display: block; font-size: 20px; font-weight: 800; margin-bottom: 8px; }
.fact span { font-size: 15px; line-height: 1.55; color: var(--muted); font-weight: 500; }

.retro { margin-top: 40px; padding: 34px; border-radius: 24px; border: 1px dashed rgba(181, 110, 240, .4); display: grid; grid-template-columns: 200px 1fr; gap: 30px; align-items: start; }
.retro b { font-size: 12px; font-weight: 900; letter-spacing: .18em; text-transform: uppercase; color: var(--lilac); }
.retro p { font-size: 20px; line-height: 1.55; font-weight: 600; }

.next { margin-top: 140px; display: grid; grid-template-columns: 1.2fr 1fr; gap: 24px; }
.nx { border-radius: 28px; border: 1px solid var(--line); background: var(--card); padding: 30px; display: grid; grid-template-columns: 1fr 1fr; gap: 24px; align-items: center; color: #fff; text-decoration: none; transition: border-color .2s ease; }
.nx:hover { border-color: rgba(181, 110, 240, .45); }
.nx-text { display: block; }
.nx small { display: block; font-size: 12px; font-weight: 800; letter-spacing: .16em; text-transform: uppercase; color: var(--dim); }
.nx b { display: block; font-size: 30px; font-weight: 800; margin: 10px 0 8px; }
.nx-text > span { display: block; font-size: 15px; line-height: 1.55; color: var(--muted); }
.nx em { display: block; margin-top: 16px; font-style: normal; font-weight: 800; font-size: 13px; letter-spacing: .12em; text-transform: uppercase; color: var(--lilac); }
.nx img { width: 100%; border-radius: 12px; border: 1px solid rgba(255, 255, 255, .1); }
.ct { border-radius: 28px; padding: 34px; background: radial-gradient(100% 120% at 50% 100%, rgba(149, 53, 215, .45), rgba(110, 139, 255, .12) 60%, transparent), rgba(27, 21, 45, .7); border: 1px solid rgba(181, 110, 240, .3); }
.ct-title { font-size: 28px; font-weight: 800; }
.ct p:not(.ct-title) { margin-top: 10px; color: var(--muted); font-size: 16px; line-height: 1.55; }
.ct .row { margin-top: 24px; display: flex; gap: 12px; flex-wrap: wrap; }

@media (max-width: 1000px) {
  .tldr { grid-template-columns: 1fr 1fr; }
  .tldr div:nth-child(2) { border-right: 0; }
  .tldr div:nth-child(n+3) { border-top: 1px solid var(--line); }
  .scope, .roles { grid-template-columns: 1fr; }
  .d .d-txt.cols3 { grid-column: auto; grid-template-columns: 1fr; gap: 14px; }
  .c4 { grid-template-columns: 1fr 1fr; }
  .qflow { grid-template-columns: repeat(3, 1fr); }
  .how { grid-template-columns: 1fr 1fr; }
  .how li:nth-child(2n) { border-right: none; }
  .how li:nth-child(-n+2) { border-bottom: 1px solid var(--line); }
  .next { grid-template-columns: 1fr; }
}
@media (max-width: 700px) {
  .tldr { grid-template-columns: 1fr; }
  .tldr div { border-right: 0; border-top: 1px solid var(--line); padding: 14px 18px 16px; }
  .tldr div:first-child { border-top: 0; }
  .cs { padding: 0 20px; }
  .cs-top { padding-top: 24px; }
  h1 { font-size: min(38px, 9.75vw); overflow-wrap: break-word; }
  .cs-intro { font-size: 17px; }
  .cs-meta { grid-template-columns: 1fr 1fr; }
  .cs-meta div, .cs-meta div:nth-child(3n), .cs-meta div:nth-child(n+4) { border-right: 1px solid var(--line); border-bottom: 1px solid var(--line); padding: 16px; }
  .cs-meta div:nth-child(2n) { border-right: none; }
  .cs-meta div:nth-child(n+5) { border-bottom: none; }
  .cs-meta dd { font-size: 14px; }
  .bar span { display: none; }
  .cs-cta { width: auto; margin-top: 16px; flex-direction: column; align-items: stretch; text-align: center; font-size: 13px; padding: 16px; border-radius: 22px; }
  .cs-sec { padding-top: 90px; }
  h2 { font-size: 28px; }
  .body { font-size: 16px; }
  .callout { font-size: 19px; padding: 22px; }
  .c4 { gap: 12px; }
  .cs-card { padding: 18px 16px; }
  .cs-card h3 { font-size: 17px; }
  .cs-card p { font-size: 14px; }
  .d { grid-template-columns: 1fr; gap: 10px; padding: 22px; }
  .steps3, .ba, .gal, .impact, .facts, .nx { grid-template-columns: 1fr; }
  .qflow { grid-template-columns: 1fr 1fr; }
  .how { grid-template-columns: 1fr; }
  .how li, .how li:nth-child(2n), .how li:nth-child(-n+2) { border-right: none; border-bottom: 1px solid var(--line); }
  .how li:last-child { border-bottom: none; }
  .m strong { font-size: 52px; }
  .quote { padding: 26px; }
  .quote blockquote { font-size: 21px; }
  .retro { grid-template-columns: 1fr; gap: 12px; padding: 24px; }
  .verify { grid-template-columns: 1fr; gap: 10px; padding: 22px; }
  .verify p { font-size: 16px; }
  .cs-meta.m3 { grid-template-columns: 1fr; }
  .cs-meta.m3 div { border-right: none; border-bottom: 1px solid var(--line); }
  .cs-meta.m3 div:last-child { border-bottom: none; }
  .gal-shot img.zoomed { aspect-ratio: var(--zoom-ratio); }
  .ba picture img { width: min(100%, var(--zoom-w), calc(460px * var(--zoom-ratio))); aspect-ratio: var(--zoom-ratio); margin: 0 auto; }
  .zoom-hint { display: block; margin-top: 10px; font-size: 13px; color: var(--dim); font-weight: 600; }
  .retro p { font-size: 17px; }
  .next { margin-top: 90px; }
}
/* Very small phones: long words must not run past the edge */
@media (max-width: 360px) {
  h1 { font-size: 30px; }
  .c4 { grid-template-columns: minmax(0, 1fr); }
}
@media (prefers-reduced-motion: reduce) {
  .ba img, .gal-shot img { transition: none; }
}
</style>
