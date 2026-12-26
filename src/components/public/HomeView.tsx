import { dictionary } from "@/data/i18n";
import { profileData } from "@/data/profile";
import { pickLocalized, type Locale } from "@/types/i18n";
import { getFeaturedProjects, getSiteSettings } from "@/lib/queries/projects";
import { buildPersonJsonLd, buildWebsiteJsonLd } from "@/lib/seo";
import { HelloPreloader } from "./HelloPreloader";
import { SiteNavbar } from "./SiteNavbar";
import { HeroSection } from "./HeroSection";
import { CoreStackSection } from "./CoreStackSection";
import { AboutSection } from "./AboutSection";
import { SelectedWorksSection } from "./SelectedWorksSection";
import { ExperienceSection } from "./ExperienceSection";
import { ContactCtaSection } from "./ContactCtaSection";
import { SiteFooter } from "./SiteFooter";
import { JsonLd } from "./JsonLd";

interface HomeViewProps {
  locale: Locale;
}

export async function HomeView({ locale }: HomeViewProps) {
  const [featuredProjects, settings] = await Promise.all([
    getFeaturedProjects(3),
    getSiteSettings(),
  ]);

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
        <CoreStackSection locale={locale} copy={copy.coreStack} />
        <AboutSection locale={locale} copy={copy.about} />
        <SelectedWorksSection
          locale={locale}
          copy={copy.works}
          projects={featuredProjects}
        />
        <ExperienceSection locale={locale} copy={copy.experience} />
        <ContactCtaSection
          locale={locale}
          copy={copy.cta}
          heroCopy={copy.hero}
          settings={settings}
        />
      </main>

      <SiteFooter locale={locale} copy={copy.footer} />
      <span className="sr-only">{profileData.name}</span>
    </>
  );
}
