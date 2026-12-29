import { dictionary } from "@/data/i18n";
import { profileData } from "@/data/profile";
import { pickLocalized, type Locale } from "@/types/i18n";
import { getFeaturedProjects, getSiteSettings } from "@/lib/queries/projects";
import { getGithubActivity } from "@/lib/queries/github";
import { buildPersonJsonLd, buildWebsiteJsonLd } from "@/lib/seo";
import { HelloPreloader } from "./HelloPreloader";
import { SiteNavbar } from "./SiteNavbar";
import { HeroSection } from "./HeroSection";
import { SectionDivider } from "./SectionDivider";
import { CrossedMarqueeRibbons } from "./CrossedMarqueeRibbons";
import { HalftoneWaveTransition } from "./HalftoneWaveTransition";
import { CoreStackSection } from "./CoreStackSection";
import { AboutSection } from "./AboutSection";
import { ScrollMaskStory } from "./ScrollMaskStory";
import { SelectedWorksSection } from "./SelectedWorksSection";
import { ExperienceSection } from "./ExperienceSection";
import { GithubActivitySection } from "./GithubActivitySection";
import { AtmosphericCtaBanner } from "./AtmosphericCtaBanner";
import { ContactCtaSection } from "./ContactCtaSection";
import { SiteFooter } from "./SiteFooter";
import { JsonLd } from "./JsonLd";

interface HomeViewProps {
  locale: Locale;
}

export async function HomeView({ locale }: HomeViewProps) {
  const [featuredProjects, settings] = await Promise.all([
    getFeaturedProjects(4),
    getSiteSettings(),
  ]);

  const githubActivity = await getGithubActivity(settings.github_url);

  const copy = dictionary[locale];
  const cvUrl = pickLocalized(locale, settings.cv_url_en, settings.cv_url_id);

  return (
    <>
      <JsonLd
        data={buildPersonJsonLd({
          email: settings.email,
          linkedinUrl: settings.linkedin_url,
          githubUrl: settings.github_url,
        })}
      />
      <JsonLd data={buildWebsiteJsonLd(locale)} />

      <HelloPreloader
        words={copy.preloader.words}
        skipHint={copy.preloader.skipHint}
      />

      <SiteNavbar
        locale={locale}
        copy={copy.nav}
        cvUrl={cvUrl}
        email={settings.email}
        githubUrl={settings.github_url}
        linkedinUrl={settings.linkedin_url}
      />

      <main id="main-content" className="flex flex-1 flex-col">
        <HeroSection locale={locale} copy={copy.hero} settings={settings} />
        <CrossedMarqueeRibbons
          frontItems={copy.ribbons.front}
          backItems={copy.ribbons.back}
        />
        <CoreStackSection locale={locale} copy={copy.coreStack} />
        <SectionDivider
          label={copy.dividers.about}
          theme="terracotta-gold"
          from="obsidian"
          to="canvas"
        />
        <AboutSection
          locale={locale}
          copy={copy.about}
          email={settings.email}
          githubUrl={settings.github_url}
          linkedinUrl={settings.linkedin_url}
        />
        <SectionDivider
          label={copy.dividers.works}
          theme="stone-crimson"
          from="canvas"
          to="canvas"
        />
        <ScrollMaskStory
          copy={copy.scrollMask}
          imageSrc="/images/scroll-mask-editorial.jpg"
        />
        <SelectedWorksSection
          locale={locale}
          copy={copy.works}
          projects={featuredProjects}
          cvUrl={cvUrl}
        />
        <SectionDivider
          label={copy.dividers.experience}
          theme="amber-stone"
          from="linen"
          to="canvas"
        />
        <ExperienceSection locale={locale} copy={copy.experience} />
        <HalftoneWaveTransition />
        <GithubActivitySection
          locale={locale}
          copy={copy.activity}
          data={githubActivity}
          githubUrl={settings.github_url}
        />
        <SectionDivider
          label={copy.dividers.cta}
          theme="terracotta-gold"
          from="obsidian"
          to="linen"
        />
        <AtmosphericCtaBanner
          copy={copy.bannerCta}
          email={settings.email}
          cvUrl={cvUrl}
          isOpenToWork={settings.is_open_to_work}
        />
        <SectionDivider
          label={copy.dividers.contact}
          theme="crimson-obsidian"
          from="linen"
          to="canvas"
        />
        <ContactCtaSection
          locale={locale}
          copy={copy.cta}
          heroCopy={copy.hero}
          receiptCopy={copy.receipt}
          settings={settings}
        />
      </main>

      <SiteFooter
        locale={locale}
        copy={copy.footer}
        navCopy={copy.nav}
        email={settings.email}
        githubUrl={settings.github_url}
        linkedinUrl={settings.linkedin_url}
        cvUrl={cvUrl}
        isOpenToWork={settings.is_open_to_work}
      />
      <span className="sr-only">{profileData.name}</span>
    </>
  );
}
