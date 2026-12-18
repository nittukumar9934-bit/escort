import { useState } from 'react';
import { CheckCircle2, ImagePlus, Plus, Save, Trash2 } from 'lucide-react';
import { STUDIO_PRESET_IMAGES } from '../data/showcaseCatalog';
import { compressImageToDataUrl } from '../lib/validators';
import type { SiteConfig } from '../types/modeling';
import { EditorialImage } from './EditorialImage';

export type SiteEditorSection =
  | 'header'
  | 'hero'
  | 'spotlight'
  | 'sections'
  | 'customArticle'
  | 'trust'
  | 'faq'
  | 'ctaBanner'
  | 'footer';

interface SiteContentEditorProps {
  siteConfig: SiteConfig;
  initialSection?: SiteEditorSection;
  onSave: (nextConfig: SiteConfig) => Promise<void>;
}

const SECTION_TABS: { id: SiteEditorSection; label: string }[] = [
  { id: 'header', label: 'Header & Logo' },
  { id: 'hero', label: 'Hero Banner & Photo' },
  { id: 'spotlight', label: 'Spotlight & Photo' },
  { id: 'sections', label: 'Headings & Stats' },
  { id: 'customArticle', label: 'Homepage Article' },
  { id: 'trust', label: 'Trust Standards' },
  { id: 'faq', label: 'FAQs & Help Desk' },
  { id: 'ctaBanner', label: 'Pink CTA Banner' },
  { id: 'footer', label: 'Footer' },
];

export function SiteContentEditor({
  siteConfig,
  initialSection = 'hero',
  onSave,
}: SiteContentEditorProps) {
  const [section, setSection] = useState<SiteEditorSection>(initialSection);
  const [draft, setDraft] = useState<SiteConfig>(() => JSON.parse(JSON.stringify(siteConfig)) as SiteConfig);
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const handleImageUpload = async (
    file: File | undefined,
    onSuccess: (dataUrl: string) => void
  ) => {
    if (!file) return;
    setStatus(null);
    try {
      const compressed = await compressImageToDataUrl(file);
      onSuccess(compressed);
      setStatus({ type: 'success', text: 'Image processed. Click Save Changes to publish.' });
    } catch (err) {
      setStatus({
        type: 'error',
        text: err instanceof Error ? err.message : 'Unable to process selected image.',
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setStatus(null);
    try {
      await onSave(draft);
      setStatus({ type: 'success', text: 'Live site content updated in database.' });
    } catch (err) {
      setStatus({
        type: 'error',
        text: err instanceof Error ? err.message : 'Unable to save site changes.',
      });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-2 border-b border-[#F4D6E4] pb-4">
        {SECTION_TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setSection(t.id)}
            className={`px-3.5 py-2 rounded-full text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
              section === t.id
                ? 'bg-[#D8005F] text-white'
                : 'bg-[#FFF5F9] border border-[#F4D6E4] text-[#593F4C] hover:text-[#D8005F]'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {status && (
        <div
          role="status"
          className={`px-4 py-3 rounded-xl text-xs border flex items-center justify-between gap-3 ${
            status.type === 'success'
              ? 'bg-[#FFF5F9] border-[#D8005F] text-[#1F1219]'
              : 'bg-[#FFE5EF] border-[#B80050] text-[#8F003D]'
          }`}
        >
          <span className="inline-flex items-center gap-2">
            {status.type === 'success' && <CheckCircle2 className="w-4 h-4 text-[#D8005F]" />}
            <span>{status.text}</span>
          </span>
          <button type="button" onClick={() => setStatus(null)} className="underline cursor-pointer">
            Dismiss
          </button>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* HEADER */}
        {section === 'header' && (
          <div className="space-y-4">
            <h3 className="font-editorial text-2xl font-semibold text-[#1F1219]">
              Header &amp; Navigation Settings
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block space-y-1 text-xs font-medium text-[#3D2632]">
                <span>Header Brand Name</span>
                <input
                  type="text"
                  required
                  value={draft.header.brandName}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      header: { ...p.header, brandName: e.target.value },
                    }))
                  }
                  className="w-full px-3 py-2 text-sm bg-[#FFF9FB] border border-[#F0C8DA] rounded-lg"
                />
              </label>

              <label className="block space-y-1 text-xs font-medium text-[#3D2632]">
                <span>Header CTA Button Text</span>
                <input
                  type="text"
                  required
                  value={draft.header.ctaLabel}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      header: { ...p.header, ctaLabel: e.target.value },
                    }))
                  }
                  className="w-full px-3 py-2 text-sm bg-[#FFF9FB] border border-[#F0C8DA] rounded-lg"
                />
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <label className="block space-y-1 text-xs font-medium text-[#3D2632]">
                <span>Link 1 (Home)</span>
                <input
                  type="text"
                  required
                  value={draft.header.navRosterLabel}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      header: { ...p.header, navRosterLabel: e.target.value },
                    }))
                  }
                  className="w-full px-3 py-2 text-xs bg-[#FFF9FB] border border-[#F0C8DA] rounded-lg"
                />
              </label>
              <label className="block space-y-1 text-xs font-medium text-[#3D2632]">
                <span>Link 2 (Cities)</span>
                <input
                  type="text"
                  required
                  value={draft.header.navCitiesLabel}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      header: { ...p.header, navCitiesLabel: e.target.value },
                    }))
                  }
                  className="w-full px-3 py-2 text-xs bg-[#FFF9FB] border border-[#F0C8DA] rounded-lg"
                />
              </label>
              <label className="block space-y-1 text-xs font-medium text-[#3D2632]">
                <span>Link 3 (Blog)</span>
                <input
                  type="text"
                  required
                  value={draft.header.navBlogLabel}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      header: { ...p.header, navBlogLabel: e.target.value },
                    }))
                  }
                  className="w-full px-3 py-2 text-xs bg-[#FFF9FB] border border-[#F0C8DA] rounded-lg"
                />
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center bg-[#FFF9FB] border border-[#F4D6E4] rounded-xl p-4">
              <div className="sm:col-span-3 flex items-center gap-3">
                <div className="w-14 h-14 rounded-full bg-white border border-[#F0C8DA] overflow-hidden flex items-center justify-center">
                  {draft.header.logoImageUrl ? (
                    <EditorialImage
                      src={draft.header.logoImageUrl}
                      alt="Logo preview"
                      fallbackTitle="Logo"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span className="text-[11px] text-[#7A5969]">Default</span>
                  )}
                </div>
              </div>
              <div className="sm:col-span-9 space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <label className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-dashed border-[#D8005F]/60 rounded-lg text-xs font-semibold text-[#D8005F] cursor-pointer">
                    <ImagePlus className="w-3.5 h-3.5" />
                    <span>Upload Logo Icon</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) =>
                        void handleImageUpload(e.target.files?.[0], (url) =>
                          setDraft((p) => ({
                            ...p,
                            header: { ...p.header, logoImageUrl: url },
                          }))
                        )
                      }
                      className="sr-only"
                    />
                  </label>
                  {draft.header.logoImageUrl && (
                    <button
                      type="button"
                      onClick={() =>
                        setDraft((p) => ({
                          ...p,
                          header: { ...p.header, logoImageUrl: '' },
                        }))
                      }
                      className="text-xs underline text-[#7A5969] cursor-pointer"
                    >
                      Reset to Default Icon
                    </button>
                  )}
                </div>
                <input
                  type="text"
                  value={draft.header.logoImageUrl}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      header: { ...p.header, logoImageUrl: e.target.value },
                    }))
                  }
                  placeholder="Optional custom logo image URL..."
                  className="w-full px-3 py-1.5 text-xs bg-white border border-[#F0C8DA] rounded-lg"
                />
              </div>
            </div>
          </div>
        )}

        {/* HERO */}
        {section === 'hero' && (
          <div className="space-y-4">
            <h3 className="font-editorial text-2xl font-semibold text-[#1F1219]">
              Hero Banner Content &amp; Background Image
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-start">
              <div className="sm:col-span-5 aspect-video bg-[#FFF5F9] border border-[#F4D6E4] rounded-xl overflow-hidden">
                <EditorialImage
                  src={draft.hero.backgroundImageUrl}
                  alt="Hero background preview"
                  fallbackTitle="Hero"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="sm:col-span-7 space-y-2.5">
                <label className="flex items-center justify-center gap-2 px-3 py-2 bg-[#FFF5F9] border border-dashed border-[#D8005F]/60 rounded-lg text-xs font-semibold text-[#D8005F] cursor-pointer">
                  <ImagePlus className="w-4 h-4" />
                  <span>Upload Hero Image from Device</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) =>
                      void handleImageUpload(e.target.files?.[0], (url) =>
                        setDraft((p) => ({
                          ...p,
                          hero: { ...p.hero, backgroundImageUrl: url },
                        }))
                      )
                    }
                    className="sr-only"
                  />
                </label>
                <input
                  type="text"
                  required
                  value={draft.hero.backgroundImageUrl}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      hero: { ...p.hero, backgroundImageUrl: e.target.value },
                    }))
                  }
                  placeholder="Hero image URL..."
                  className="w-full px-3 py-2 text-xs bg-[#FFF9FB] border border-[#F0C8DA] rounded-lg"
                />
                <select
                  value=""
                  onChange={(e) => {
                    if (e.target.value) {
                      setDraft((p) => ({
                        ...p,
                        hero: { ...p.hero, backgroundImageUrl: e.target.value },
                      }));
                    }
                  }}
                  className="w-full px-3 py-2 text-xs bg-[#FFF9FB] border border-[#F0C8DA] rounded-lg"
                >
                  <option value="">Choose studio preset photo...</option>
                  {STUDIO_PRESET_IMAGES.map((preset) => (
                    <option key={preset.url} value={preset.url}>
                      {preset.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <label className="block space-y-1 text-xs font-medium text-[#3D2632]">
              <span>Eyebrow Label</span>
              <input
                type="text"
                required
                value={draft.hero.eyebrow}
                onChange={(e) =>
                  setDraft((p) => ({ ...p, hero: { ...p.hero, eyebrow: e.target.value } }))
                }
                className="w-full px-3 py-2 text-xs bg-[#FFF9FB] border border-[#F0C8DA] rounded-lg"
              />
            </label>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block space-y-1 text-xs font-medium text-[#3D2632]">
                <span>Headline First Part (White)</span>
                <input
                  type="text"
                  required
                  value={draft.hero.titlePrefix}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      hero: { ...p.hero, titlePrefix: e.target.value },
                    }))
                  }
                  className="w-full px-3 py-2 text-sm bg-[#FFF9FB] border border-[#F0C8DA] rounded-lg"
                />
              </label>
              <label className="block space-y-1 text-xs font-medium text-[#3D2632]">
                <span>Headline Pink Accent Part</span>
                <input
                  type="text"
                  required
                  value={draft.hero.titleHighlight}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      hero: { ...p.hero, titleHighlight: e.target.value },
                    }))
                  }
                  className="w-full px-3 py-2 text-sm bg-[#FFF9FB] border border-[#F0C8DA] rounded-lg"
                />
              </label>
            </div>

            <label className="block space-y-1 text-xs font-medium text-[#3D2632]">
              <span>Hero Subtitle</span>
              <textarea
                rows={3}
                required
                value={draft.hero.subtitle}
                onChange={(e) =>
                  setDraft((p) => ({ ...p, hero: { ...p.hero, subtitle: e.target.value } }))
                }
                className="w-full px-3 py-2 text-sm bg-[#FFF9FB] border border-[#F0C8DA] rounded-lg"
              />
            </label>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block space-y-1 text-xs font-medium text-[#3D2632]">
                <span>Primary Button Text</span>
                <input
                  type="text"
                  required
                  value={draft.hero.primaryCtaLabel}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      hero: { ...p.hero, primaryCtaLabel: e.target.value },
                    }))
                  }
                  className="w-full px-3 py-2 text-xs bg-[#FFF9FB] border border-[#F0C8DA] rounded-lg"
                />
              </label>
              <label className="block space-y-1 text-xs font-medium text-[#3D2632]">
                <span>Secondary Button Text</span>
                <input
                  type="text"
                  required
                  value={draft.hero.secondaryCtaLabel}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      hero: { ...p.hero, secondaryCtaLabel: e.target.value },
                    }))
                  }
                  className="w-full px-3 py-2 text-xs bg-[#FFF9FB] border border-[#F0C8DA] rounded-lg"
                />
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {draft.hero.highlights.map((item, idx) => (
                <label key={idx} className="block space-y-1 text-xs font-medium text-[#3D2632]">
                  <span>Highlight {idx + 1}</span>
                  <input
                    type="text"
                    required
                    value={item}
                    onChange={(e) => {
                      const next = [...draft.hero.highlights];
                      next[idx] = e.target.value;
                      setDraft((p) => ({ ...p, hero: { ...p.hero, highlights: next } }));
                    }}
                    className="w-full px-3 py-2 text-xs bg-[#FFF9FB] border border-[#F0C8DA] rounded-lg"
                  />
                </label>
              ))}
            </div>
          </div>
        )}

        {/* SPOTLIGHT */}
        {section === 'spotlight' && (
          <div className="space-y-4">
            <h3 className="font-editorial text-2xl font-semibold text-[#1F1219]">
              Agency Spotlight Section &amp; Portrait Image
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center bg-[#FFF9FB] border border-[#F4D6E4] rounded-xl p-4">
              <div className="sm:col-span-3 aspect-[3/4] bg-white border border-[#F0C8DA] rounded-lg overflow-hidden flex items-center justify-center">
                {draft.spotlight.overrideImageUrl ? (
                  <EditorialImage
                    src={draft.spotlight.overrideImageUrl}
                    alt="Spotlight preview"
                    fallbackTitle="Spotlight"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <span className="text-[11px] text-[#7A5969] text-center px-2">
                    Uses Featured Model Portrait
                  </span>
                )}
              </div>
              <div className="sm:col-span-9 space-y-2.5">
                <div className="flex flex-wrap items-center gap-2">
                  <label className="inline-flex items-center gap-1.5 px-3 py-2 bg-white border border-dashed border-[#D8005F]/60 rounded-lg text-xs font-semibold text-[#D8005F] cursor-pointer">
                    <ImagePlus className="w-3.5 h-3.5" />
                    <span>Upload Custom Spotlight Portrait</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) =>
                        void handleImageUpload(e.target.files?.[0], (url) =>
                          setDraft((p) => ({
                            ...p,
                            spotlight: { ...p.spotlight, overrideImageUrl: url },
                          }))
                        )
                      }
                      className="sr-only"
                    />
                  </label>
                  {draft.spotlight.overrideImageUrl && (
                    <button
                      type="button"
                      onClick={() =>
                        setDraft((p) => ({
                          ...p,
                          spotlight: { ...p.spotlight, overrideImageUrl: '' },
                        }))
                      }
                      className="text-xs underline text-[#7A5969] cursor-pointer"
                    >
                      Use Featured Model Photo
                    </button>
                  )}
                </div>
                <input
                  type="text"
                  value={draft.spotlight.overrideImageUrl}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      spotlight: { ...p.spotlight, overrideImageUrl: e.target.value },
                    }))
                  }
                  placeholder="Optional custom portrait URL (leave blank for automatic featured model)..."
                  className="w-full px-3 py-2 text-xs bg-white border border-[#F0C8DA] rounded-lg"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <label className="block space-y-1 text-xs font-medium text-[#3D2632]">
                <span>Eyebrow</span>
                <input
                  type="text"
                  required
                  value={draft.spotlight.eyebrow}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      spotlight: { ...p.spotlight, eyebrow: e.target.value },
                    }))
                  }
                  className="w-full px-3 py-2 text-xs bg-[#FFF9FB] border border-[#F0C8DA] rounded-lg"
                />
              </label>
              <label className="block space-y-1 text-xs font-medium text-[#3D2632]">
                <span>Heading Prefix</span>
                <input
                  type="text"
                  required
                  value={draft.spotlight.headingPrefix}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      spotlight: { ...p.spotlight, headingPrefix: e.target.value },
                    }))
                  }
                  className="w-full px-3 py-2 text-xs bg-[#FFF9FB] border border-[#F0C8DA] rounded-lg"
                />
              </label>
              <label className="block space-y-1 text-xs font-medium text-[#3D2632]">
                <span>Heading Pink Highlight</span>
                <input
                  type="text"
                  required
                  value={draft.spotlight.headingHighlight}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      spotlight: { ...p.spotlight, headingHighlight: e.target.value },
                    }))
                  }
                  className="w-full px-3 py-2 text-xs bg-[#FFF9FB] border border-[#F0C8DA] rounded-lg"
                />
              </label>
            </div>

            <label className="block space-y-1 text-xs font-medium text-[#3D2632]">
              <span>Paragraph 1</span>
              <textarea
                rows={2}
                required
                value={draft.spotlight.paragraph1}
                onChange={(e) =>
                  setDraft((p) => ({
                    ...p,
                    spotlight: { ...p.spotlight, paragraph1: e.target.value },
                  }))
                }
                className="w-full px-3 py-2 text-sm bg-[#FFF9FB] border border-[#F0C8DA] rounded-lg"
              />
            </label>

            <label className="block space-y-1 text-xs font-medium text-[#3D2632]">
              <span>Paragraph 2</span>
              <textarea
                rows={2}
                required
                value={draft.spotlight.paragraph2}
                onChange={(e) =>
                  setDraft((p) => ({
                    ...p,
                    spotlight: { ...p.spotlight, paragraph2: e.target.value },
                  }))
                }
                className="w-full px-3 py-2 text-sm bg-[#FFF9FB] border border-[#F0C8DA] rounded-lg"
              />
            </label>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="grid grid-cols-3 gap-2">
                <label className="block space-y-1 text-xs font-medium text-[#3D2632]">
                  <span>Pink Card 1 Value</span>
                  <input
                    type="text"
                    required
                    value={draft.spotlight.card1Value}
                    onChange={(e) =>
                      setDraft((p) => ({
                        ...p,
                        spotlight: { ...p.spotlight, card1Value: e.target.value },
                      }))
                    }
                    className="w-full px-2.5 py-2 text-xs bg-[#FFF9FB] border border-[#F0C8DA] rounded-lg"
                  />
                </label>
                <label className="col-span-2 block space-y-1 text-xs font-medium text-[#3D2632]">
                  <span>Pink Card 1 Caption</span>
                  <input
                    type="text"
                    required
                    value={draft.spotlight.card1Label}
                    onChange={(e) =>
                      setDraft((p) => ({
                        ...p,
                        spotlight: { ...p.spotlight, card1Label: e.target.value },
                      }))
                    }
                    className="w-full px-2.5 py-2 text-xs bg-[#FFF9FB] border border-[#F0C8DA] rounded-lg"
                  />
                </label>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <label className="block space-y-1 text-xs font-medium text-[#3D2632]">
                  <span>Pink Card 2 Value</span>
                  <input
                    type="text"
                    required
                    value={draft.spotlight.card2Value}
                    onChange={(e) =>
                      setDraft((p) => ({
                        ...p,
                        spotlight: { ...p.spotlight, card2Value: e.target.value },
                      }))
                    }
                    className="w-full px-2.5 py-2 text-xs bg-[#FFF9FB] border border-[#F0C8DA] rounded-lg"
                  />
                </label>
                <label className="col-span-2 block space-y-1 text-xs font-medium text-[#3D2632]">
                  <span>Pink Card 2 Caption</span>
                  <input
                    type="text"
                    required
                    value={draft.spotlight.card2Label}
                    onChange={(e) =>
                      setDraft((p) => ({
                        ...p,
                        spotlight: { ...p.spotlight, card2Label: e.target.value },
                      }))
                    }
                    className="w-full px-2.5 py-2 text-xs bg-[#FFF9FB] border border-[#F0C8DA] rounded-lg"
                  />
                </label>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block space-y-1 text-xs font-medium text-[#3D2632]">
                <span>Studio Desk Hours Text</span>
                <input
                  type="text"
                  required
                  value={draft.spotlight.deskHoursLabel}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      spotlight: { ...p.spotlight, deskHoursLabel: e.target.value },
                    }))
                  }
                  className="w-full px-3 py-2 text-xs bg-[#FFF9FB] border border-[#F0C8DA] rounded-lg"
                />
              </label>
              <label className="block space-y-1 text-xs font-medium text-[#3D2632]">
                <span>Contact Button Label</span>
                <input
                  type="text"
                  required
                  value={draft.spotlight.contactButtonLabel}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      spotlight: { ...p.spotlight, contactButtonLabel: e.target.value },
                    }))
                  }
                  className="w-full px-3 py-2 text-xs bg-[#FFF9FB] border border-[#F0C8DA] rounded-lg"
                />
              </label>
            </div>
          </div>
        )}

        {/* HEADINGS & STATS */}
        {section === 'sections' && (
          <div className="space-y-5">
            <h3 className="font-editorial text-2xl font-semibold text-[#1F1219]">
              Homepage Section Headings &amp; Proof Stats
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block space-y-1 text-xs font-medium text-[#3D2632]">
                <span>Portfolio Eyebrow</span>
                <input
                  type="text"
                  required
                  value={draft.sections.portfolioEyebrow}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      sections: { ...p.sections, portfolioEyebrow: e.target.value },
                    }))
                  }
                  className="w-full px-3 py-2 text-xs bg-[#FFF9FB] border border-[#F0C8DA] rounded-lg"
                />
              </label>
              <label className="block space-y-1 text-xs font-medium text-[#3D2632]">
                <span>Portfolio Pink Highlight</span>
                <input
                  type="text"
                  required
                  value={draft.sections.portfolioTitleHighlight}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      sections: { ...p.sections, portfolioTitleHighlight: e.target.value },
                    }))
                  }
                  className="w-full px-3 py-2 text-xs bg-[#FFF9FB] border border-[#F0C8DA] rounded-lg"
                />
              </label>
              <label className="block space-y-1 text-xs font-medium text-[#3D2632]">
                <span>Portfolio Title Prefix</span>
                <input
                  type="text"
                  required
                  value={draft.sections.portfolioTitlePrefix}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      sections: { ...p.sections, portfolioTitlePrefix: e.target.value },
                    }))
                  }
                  className="w-full px-3 py-2 text-xs bg-[#FFF9FB] border border-[#F0C8DA] rounded-lg"
                />
              </label>
              <label className="block space-y-1 text-xs font-medium text-[#3D2632]">
                <span>Portfolio Title Suffix</span>
                <input
                  type="text"
                  required
                  value={draft.sections.portfolioTitleSuffix}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      sections: { ...p.sections, portfolioTitleSuffix: e.target.value },
                    }))
                  }
                  className="w-full px-3 py-2 text-xs bg-[#FFF9FB] border border-[#F0C8DA] rounded-lg"
                />
              </label>
            </div>

            <label className="block space-y-1 text-xs font-medium text-[#3D2632]">
              <span>Portfolio Section Subtitle</span>
              <input
                type="text"
                required
                value={draft.sections.portfolioSubtitle}
                onChange={(e) =>
                  setDraft((p) => ({
                    ...p,
                    sections: { ...p.sections, portfolioSubtitle: e.target.value },
                  }))
                }
                className="w-full px-3 py-2 text-xs bg-[#FFF9FB] border border-[#F0C8DA] rounded-lg"
              />
            </label>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-[#FAECF2] pt-4">
              <label className="block space-y-1 text-xs font-medium text-[#3D2632]">
                <span>Listings Eyebrow</span>
                <input
                  type="text"
                  required
                  value={draft.sections.listingsEyebrow}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      sections: { ...p.sections, listingsEyebrow: e.target.value },
                    }))
                  }
                  className="w-full px-3 py-2 text-xs bg-[#FFF9FB] border border-[#F0C8DA] rounded-lg"
                />
              </label>
              <label className="block space-y-1 text-xs font-medium text-[#3D2632]">
                <span>Listings Pink Title</span>
                <input
                  type="text"
                  required
                  value={draft.sections.listingsTitleHighlight}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      sections: { ...p.sections, listingsTitleHighlight: e.target.value },
                    }))
                  }
                  className="w-full px-3 py-2 text-xs bg-[#FFF9FB] border border-[#F0C8DA] rounded-lg"
                />
              </label>
              <label className="block space-y-1 text-xs font-medium text-[#3D2632]">
                <span>Listings Dark Suffix</span>
                <input
                  type="text"
                  required
                  value={draft.sections.listingsTitleSuffix}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      sections: { ...p.sections, listingsTitleSuffix: e.target.value },
                    }))
                  }
                  className="w-full px-3 py-2 text-xs bg-[#FFF9FB] border border-[#F0C8DA] rounded-lg"
                />
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block space-y-1 text-xs font-medium text-[#3D2632]">
                <span>Cities Section Title</span>
                <input
                  type="text"
                  required
                  value={draft.sections.citiesTitle}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      sections: { ...p.sections, citiesTitle: e.target.value },
                    }))
                  }
                  className="w-full px-3 py-2 text-xs bg-[#FFF9FB] border border-[#F0C8DA] rounded-lg"
                />
              </label>
              <label className="block space-y-1 text-xs font-medium text-[#3D2632]">
                <span>Homepage Articles Section Title</span>
                <input
                  type="text"
                  required
                  value={draft.sections.blogTitle}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      sections: { ...p.sections, blogTitle: e.target.value },
                    }))
                  }
                  className="w-full px-3 py-2 text-xs bg-[#FFF9FB] border border-[#F0C8DA] rounded-lg"
                />
              </label>
            </div>

            <div className="border-t border-[#FAECF2] pt-4 space-y-3">
              <p className="text-xs font-semibold text-[#D8005F]">4-Column Proof Strip Metrics</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {draft.proofStats.map((stat, idx) => (
                  <div key={idx} className="bg-[#FFF9FB] border border-[#F4D6E4] rounded-xl p-3 space-y-2">
                    <input
                      type="text"
                      required
                      value={stat.value}
                      onChange={(e) => {
                        const next = [...draft.proofStats];
                        next[idx] = { ...next[idx], value: e.target.value };
                        setDraft((p) => ({ ...p, proofStats: next }));
                      }}
                      className="w-full px-2.5 py-1.5 text-sm font-mono font-semibold bg-white border border-[#F0C8DA] rounded-lg"
                    />
                    <input
                      type="text"
                      required
                      value={stat.label}
                      onChange={(e) => {
                        const next = [...draft.proofStats];
                        next[idx] = { ...next[idx], label: e.target.value };
                        setDraft((p) => ({ ...p, proofStats: next }));
                      }}
                      className="w-full px-2.5 py-1.5 text-xs bg-white border border-[#F0C8DA] rounded-lg"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* HOMEPAGE FEATURE ARTICLE */}
        {section === 'customArticle' && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="font-editorial text-2xl font-semibold text-[#1F1219]">
                Featured Homepage Article Block
              </h3>
              <label className="inline-flex items-center gap-2 text-xs font-semibold text-[#1F1219] bg-[#FFF5F9] border border-[#F4D6E4] px-3.5 py-2 rounded-full cursor-pointer">
                <input
                  type="checkbox"
                  checked={draft.customArticle.enabled}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      customArticle: { ...p.customArticle, enabled: e.target.checked },
                    }))
                  }
                  className="w-4 h-4 accent-[#D8005F]"
                />
                <span>Display this Featured Article on Homepage</span>
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-start">
              <div className="sm:col-span-5 aspect-[4/3] bg-[#FFF5F9] border border-[#F4D6E4] rounded-xl overflow-hidden">
                <EditorialImage
                  src={draft.customArticle.coverImageUrl}
                  alt="Featured homepage article cover"
                  fallbackTitle="Article"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="sm:col-span-7 space-y-2.5">
                <label className="flex items-center justify-center gap-2 px-3 py-2 bg-[#FFF5F9] border border-dashed border-[#D8005F]/60 rounded-lg text-xs font-semibold text-[#D8005F] cursor-pointer">
                  <ImagePlus className="w-4 h-4" />
                  <span>Upload Article Cover Image</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) =>
                      void handleImageUpload(e.target.files?.[0], (url) =>
                        setDraft((p) => ({
                          ...p,
                          customArticle: { ...p.customArticle, coverImageUrl: url },
                        }))
                      )
                    }
                    className="sr-only"
                  />
                </label>
                <input
                  type="text"
                  required
                  value={draft.customArticle.coverImageUrl}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      customArticle: { ...p.customArticle, coverImageUrl: e.target.value },
                    }))
                  }
                  className="w-full px-3 py-2 text-xs bg-[#FFF9FB] border border-[#F0C8DA] rounded-lg"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block space-y-1 text-xs font-medium text-[#3D2632]">
                <span>Article Eyebrow</span>
                <input
                  type="text"
                  required
                  value={draft.customArticle.eyebrow}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      customArticle: { ...p.customArticle, eyebrow: e.target.value },
                    }))
                  }
                  className="w-full px-3 py-2 text-xs bg-[#FFF9FB] border border-[#F0C8DA] rounded-lg"
                />
              </label>
              <label className="block space-y-1 text-xs font-medium text-[#3D2632]">
                <span>Author Byline</span>
                <input
                  type="text"
                  required
                  value={draft.customArticle.authorName}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      customArticle: { ...p.customArticle, authorName: e.target.value },
                    }))
                  }
                  className="w-full px-3 py-2 text-xs bg-[#FFF9FB] border border-[#F0C8DA] rounded-lg"
                />
              </label>
            </div>

            <label className="block space-y-1 text-xs font-medium text-[#3D2632]">
              <span>Article Headline</span>
              <input
                type="text"
                required
                value={draft.customArticle.title}
                onChange={(e) =>
                  setDraft((p) => ({
                    ...p,
                    customArticle: { ...p.customArticle, title: e.target.value },
                  }))
                }
                className="w-full px-3 py-2 text-sm bg-[#FFF9FB] border border-[#F0C8DA] rounded-lg"
              />
            </label>

            <label className="block space-y-1 text-xs font-medium text-[#3D2632]">
              <span>Lead Summary</span>
              <textarea
                rows={2}
                required
                value={draft.customArticle.excerpt}
                onChange={(e) =>
                  setDraft((p) => ({
                    ...p,
                    customArticle: { ...p.customArticle, excerpt: e.target.value },
                  }))
                }
                className="w-full px-3 py-2 text-sm bg-[#FFF9FB] border border-[#F0C8DA] rounded-lg"
              />
            </label>

            <label className="block space-y-1 text-xs font-medium text-[#3D2632]">
              <span>Full Article Body (Displayed directly on Homepage)</span>
              <textarea
                rows={6}
                required
                value={draft.customArticle.body}
                onChange={(e) =>
                  setDraft((p) => ({
                    ...p,
                    customArticle: { ...p.customArticle, body: e.target.value },
                  }))
                }
                className="w-full px-3 py-2 text-sm bg-[#FFF9FB] border border-[#F0C8DA] rounded-lg"
              />
            </label>
          </div>
        )}

        {/* TRUST STANDARDS */}
        {section === 'trust' && (
          <div className="space-y-4">
            <h3 className="font-editorial text-2xl font-semibold text-[#1F1219]">
              Agency Standards &amp; 4 Trust Pillars
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <label className="block space-y-1 text-xs font-medium text-[#3D2632]">
                <span>Eyebrow</span>
                <input
                  type="text"
                  required
                  value={draft.trust.eyebrow}
                  onChange={(e) =>
                    setDraft((p) => ({ ...p, trust: { ...p.trust, eyebrow: e.target.value } }))
                  }
                  className="w-full px-3 py-2 text-xs bg-[#FFF9FB] border border-[#F0C8DA] rounded-lg"
                />
              </label>
              <label className="block space-y-1 text-xs font-medium text-[#3D2632]">
                <span>Heading Prefix</span>
                <input
                  type="text"
                  required
                  value={draft.trust.headingPrefix}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      trust: { ...p.trust, headingPrefix: e.target.value },
                    }))
                  }
                  className="w-full px-3 py-2 text-xs bg-[#FFF9FB] border border-[#F0C8DA] rounded-lg"
                />
              </label>
              <label className="block space-y-1 text-xs font-medium text-[#3D2632]">
                <span>Heading Pink Highlight</span>
                <input
                  type="text"
                  required
                  value={draft.trust.headingHighlight}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      trust: { ...p.trust, headingHighlight: e.target.value },
                    }))
                  }
                  className="w-full px-3 py-2 text-xs bg-[#FFF9FB] border border-[#F0C8DA] rounded-lg"
                />
              </label>
            </div>

            <label className="block space-y-1 text-xs font-medium text-[#3D2632]">
              <span>Section Subtitle</span>
              <input
                type="text"
                required
                value={draft.trust.subtitle}
                onChange={(e) =>
                  setDraft((p) => ({ ...p, trust: { ...p.trust, subtitle: e.target.value } }))
                }
                className="w-full px-3 py-2 text-xs bg-[#FFF9FB] border border-[#F0C8DA] rounded-lg"
              />
            </label>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {draft.trust.items.map((item, idx) => (
                <div key={idx} className="bg-[#FFF9FB] border border-[#F4D6E4] rounded-xl p-4 space-y-2.5">
                  <input
                    type="text"
                    required
                    value={item.eyebrow}
                    onChange={(e) => {
                      const next = [...draft.trust.items];
                      next[idx] = { ...next[idx], eyebrow: e.target.value };
                      setDraft((p) => ({ ...p, trust: { ...p.trust, items: next } }));
                    }}
                    className="w-full px-2.5 py-1.5 text-xs font-semibold bg-white border border-[#F0C8DA] rounded-lg"
                  />
                  <input
                    type="text"
                    required
                    value={item.title}
                    onChange={(e) => {
                      const next = [...draft.trust.items];
                      next[idx] = { ...next[idx], title: e.target.value };
                      setDraft((p) => ({ ...p, trust: { ...p.trust, items: next } }));
                    }}
                    className="w-full px-2.5 py-1.5 text-sm font-semibold bg-white border border-[#F0C8DA] rounded-lg"
                  />
                  <textarea
                    rows={2}
                    required
                    value={item.description}
                    onChange={(e) => {
                      const next = [...draft.trust.items];
                      next[idx] = { ...next[idx], description: e.target.value };
                      setDraft((p) => ({ ...p, trust: { ...p.trust, items: next } }));
                    }}
                    className="w-full px-2.5 py-1.5 text-xs bg-white border border-[#F0C8DA] rounded-lg"
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* FAQS & HELP DESK */}
        {section === 'faq' && (
          <div className="space-y-5">
            <h3 className="font-editorial text-2xl font-semibold text-[#1F1219]">
              Help Desk Card &amp; Booking FAQs
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-[#FFF9FB] border border-[#F4D6E4] rounded-xl p-4">
              <label className="block space-y-1 text-xs font-medium text-[#3D2632]">
                <span>Help Card Heading</span>
                <input
                  type="text"
                  required
                  value={draft.faq.helpTitle}
                  onChange={(e) =>
                    setDraft((p) => ({ ...p, faq: { ...p.faq, helpTitle: e.target.value } }))
                  }
                  className="w-full px-3 py-2 text-xs bg-white border border-[#F0C8DA] rounded-lg"
                />
              </label>
              <label className="block space-y-1 text-xs font-medium text-[#3D2632]">
                <span>Help Location Line</span>
                <input
                  type="text"
                  required
                  value={draft.faq.locationLine}
                  onChange={(e) =>
                    setDraft((p) => ({ ...p, faq: { ...p.faq, locationLine: e.target.value } }))
                  }
                  className="w-full px-3 py-2 text-xs bg-white border border-[#F0C8DA] rounded-lg"
                />
              </label>
              <label className="block space-y-1 text-xs font-medium text-[#3D2632]">
                <span>Support Hours</span>
                <input
                  type="text"
                  required
                  value={draft.faq.supportHours}
                  onChange={(e) =>
                    setDraft((p) => ({ ...p, faq: { ...p.faq, supportHours: e.target.value } }))
                  }
                  className="w-full px-3 py-2 text-xs bg-white border border-[#F0C8DA] rounded-lg"
                />
              </label>
              <label className="block space-y-1 text-xs font-medium text-[#3D2632]">
                <span>FAQ Main Heading</span>
                <input
                  type="text"
                  required
                  value={draft.faq.heading}
                  onChange={(e) =>
                    setDraft((p) => ({ ...p, faq: { ...p.faq, heading: e.target.value } }))
                  }
                  className="w-full px-3 py-2 text-xs bg-white border border-[#F0C8DA] rounded-lg"
                />
              </label>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold text-[#D8005F]">
                  FAQ Questions ({draft.faq.items.length}/12)
                </p>
                {draft.faq.items.length < 12 && (
                  <button
                    type="button"
                    onClick={() =>
                      setDraft((p) => ({
                        ...p,
                        faq: {
                          ...p.faq,
                          items: [
                            ...p.faq.items,
                            { question: 'New Booking Question?', answer: 'Provide answer details here.' },
                          ],
                        },
                      }))
                    }
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-semibold bg-[#FFF0F6] text-[#D8005F] border border-[#F4D6E4] cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add FAQ</span>
                  </button>
                )}
              </div>

              {draft.faq.items.map((item, idx) => (
                <div key={idx} className="bg-[#FFF9FB] border border-[#F4D6E4] rounded-xl p-4 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-mono font-semibold text-[#D8005F]">
                      Question {String(idx + 1).padStart(2, '0')}
                    </span>
                    {draft.faq.items.length > 1 && (
                      <button
                        type="button"
                        onClick={() =>
                          setDraft((p) => ({
                            ...p,
                            faq: {
                              ...p.faq,
                              items: p.faq.items.filter((_, i) => i !== idx),
                            },
                          }))
                        }
                        className="inline-flex items-center gap-1 text-xs text-[#7A5969] hover:text-[#B80050] cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Remove</span>
                      </button>
                    )}
                  </div>
                  <input
                    type="text"
                    required
                    value={item.question}
                    onChange={(e) => {
                      const next = [...draft.faq.items];
                      next[idx] = { ...next[idx], question: e.target.value };
                      setDraft((p) => ({ ...p, faq: { ...p.faq, items: next } }));
                    }}
                    className="w-full px-3 py-2 text-xs font-semibold bg-white border border-[#F0C8DA] rounded-lg"
                  />
                  <textarea
                    rows={2}
                    required
                    value={item.answer}
                    onChange={(e) => {
                      const next = [...draft.faq.items];
                      next[idx] = { ...next[idx], answer: e.target.value };
                      setDraft((p) => ({ ...p, faq: { ...p.faq, items: next } }));
                    }}
                    className="w-full px-3 py-2 text-xs bg-white border border-[#F0C8DA] rounded-lg"
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* PINK CTA BANNER */}
        {section === 'ctaBanner' && (
          <div className="space-y-4">
            <h3 className="font-editorial text-2xl font-semibold text-[#1F1219]">
              Pre-Footer Pink CTA Banner
            </h3>

            <label className="block space-y-1 text-xs font-medium text-[#3D2632]">
              <span>Eyebrow</span>
              <input
                type="text"
                required
                value={draft.ctaBanner.eyebrow}
                onChange={(e) =>
                  setDraft((p) => ({
                    ...p,
                    ctaBanner: { ...p.ctaBanner, eyebrow: e.target.value },
                  }))
                }
                className="w-full px-3 py-2 text-xs bg-[#FFF9FB] border border-[#F0C8DA] rounded-lg"
              />
            </label>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block space-y-1 text-xs font-medium text-[#3D2632]">
                <span>Heading Prefix (White)</span>
                <input
                  type="text"
                  required
                  value={draft.ctaBanner.headingPrefix}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      ctaBanner: { ...p.ctaBanner, headingPrefix: e.target.value },
                    }))
                  }
                  className="w-full px-3 py-2 text-sm bg-[#FFF9FB] border border-[#F0C8DA] rounded-lg"
                />
              </label>
              <label className="block space-y-1 text-xs font-medium text-[#3D2632]">
                <span>Heading Highlight (Gold)</span>
                <input
                  type="text"
                  required
                  value={draft.ctaBanner.headingHighlight}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      ctaBanner: { ...p.ctaBanner, headingHighlight: e.target.value },
                    }))
                  }
                  className="w-full px-3 py-2 text-sm bg-[#FFF9FB] border border-[#F0C8DA] rounded-lg"
                />
              </label>
            </div>

            <label className="block space-y-1 text-xs font-medium text-[#3D2632]">
              <span>Banner Description</span>
              <textarea
                rows={3}
                required
                value={draft.ctaBanner.description}
                onChange={(e) =>
                  setDraft((p) => ({
                    ...p,
                    ctaBanner: { ...p.ctaBanner, description: e.target.value },
                  }))
                }
                className="w-full px-3 py-2 text-sm bg-[#FFF9FB] border border-[#F0C8DA] rounded-lg"
              />
            </label>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <label className="block space-y-1 text-xs font-medium text-[#3D2632]">
                <span>White Button Text</span>
                <input
                  type="text"
                  required
                  value={draft.ctaBanner.primaryButtonLabel}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      ctaBanner: { ...p.ctaBanner, primaryButtonLabel: e.target.value },
                    }))
                  }
                  className="w-full px-3 py-2 text-xs bg-[#FFF9FB] border border-[#F0C8DA] rounded-lg"
                />
              </label>
              <label className="block space-y-1 text-xs font-medium text-[#3D2632]">
                <span>Green Button Text</span>
                <input
                  type="text"
                  required
                  value={draft.ctaBanner.secondaryButtonLabel}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      ctaBanner: { ...p.ctaBanner, secondaryButtonLabel: e.target.value },
                    }))
                  }
                  className="w-full px-3 py-2 text-xs bg-[#FFF9FB] border border-[#F0C8DA] rounded-lg"
                />
              </label>
              <label className="block space-y-1 text-xs font-medium text-[#3D2632]">
                <span>Bottom Studio Line</span>
                <input
                  type="text"
                  required
                  value={draft.ctaBanner.bottomTagline}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      ctaBanner: { ...p.ctaBanner, bottomTagline: e.target.value },
                    }))
                  }
                  className="w-full px-3 py-2 text-xs bg-[#FFF9FB] border border-[#F0C8DA] rounded-lg"
                />
              </label>
            </div>
          </div>
        )}

        {/* FOOTER */}
        {section === 'footer' && (
          <div className="space-y-4">
            <h3 className="font-editorial text-2xl font-semibold text-[#1F1219]">
              Footer Content, Pre-Footer CTA &amp; Address
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block space-y-1 text-xs font-medium text-[#3D2632]">
                <span>Pre-Footer Eyebrow</span>
                <input
                  type="text"
                  required
                  value={draft.footer.preFooterEyebrow}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      footer: { ...p.footer, preFooterEyebrow: e.target.value },
                    }))
                  }
                  className="w-full px-3 py-2 text-xs bg-[#FFF9FB] border border-[#F0C8DA] rounded-lg"
                />
              </label>
              <label className="block space-y-1 text-xs font-medium text-[#3D2632]">
                <span>Pre-Footer Headline</span>
                <input
                  type="text"
                  required
                  value={draft.footer.preFooterHeading}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      footer: { ...p.footer, preFooterHeading: e.target.value },
                    }))
                  }
                  className="w-full px-3 py-2 text-xs bg-[#FFF9FB] border border-[#F0C8DA] rounded-lg"
                />
              </label>
            </div>

            <label className="block space-y-1 text-xs font-medium text-[#3D2632]">
              <span>Pre-Footer Description</span>
              <textarea
                rows={2}
                required
                value={draft.footer.preFooterDescription}
                onChange={(e) =>
                  setDraft((p) => ({
                    ...p,
                    footer: { ...p.footer, preFooterDescription: e.target.value },
                  }))
                }
                className="w-full px-3 py-2 text-sm bg-[#FFF9FB] border border-[#F0C8DA] rounded-lg"
              />
            </label>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block space-y-1 text-xs font-medium text-[#3D2632]">
                <span>Pre-Footer Primary Button</span>
                <input
                  type="text"
                  required
                  value={draft.footer.preFooterCallLabel}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      footer: { ...p.footer, preFooterCallLabel: e.target.value },
                    }))
                  }
                  className="w-full px-3 py-2 text-xs bg-[#FFF9FB] border border-[#F0C8DA] rounded-lg"
                />
              </label>
              <label className="block space-y-1 text-xs font-medium text-[#3D2632]">
                <span>Pre-Footer Green Button</span>
                <input
                  type="text"
                  required
                  value={draft.footer.preFooterBriefLabel}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      footer: { ...p.footer, preFooterBriefLabel: e.target.value },
                    }))
                  }
                  className="w-full px-3 py-2 text-xs bg-[#FFF9FB] border border-[#F0C8DA] rounded-lg"
                />
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-[#FAECF2] pt-4">
              <label className="block space-y-1 text-xs font-medium text-[#3D2632]">
                <span>Footer Brand Wordmark (Part 1)</span>
                <input
                  type="text"
                  required
                  value={draft.footer.brandNamePrefix}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      footer: { ...p.footer, brandNamePrefix: e.target.value },
                    }))
                  }
                  className="w-full px-3 py-2 text-xs bg-[#FFF9FB] border border-[#F0C8DA] rounded-lg"
                />
              </label>
              <label className="block space-y-1 text-xs font-medium text-[#3D2632]">
                <span>Footer Brand Accent (Part 2 Pink)</span>
                <input
                  type="text"
                  required
                  value={draft.footer.brandNameAccent}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      footer: { ...p.footer, brandNameAccent: e.target.value },
                    }))
                  }
                  className="w-full px-3 py-2 text-xs bg-[#FFF9FB] border border-[#F0C8DA] rounded-lg"
                />
              </label>
            </div>

            <label className="block space-y-1 text-xs font-medium text-[#3D2632]">
              <span>Footer About Paragraph</span>
              <textarea
                rows={2}
                required
                value={draft.footer.brandDescription}
                onChange={(e) =>
                  setDraft((p) => ({
                    ...p,
                    footer: { ...p.footer, brandDescription: e.target.value },
                  }))
                }
                className="w-full px-3 py-2 text-sm bg-[#FFF9FB] border border-[#F0C8DA] rounded-lg"
              />
            </label>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block space-y-1 text-xs font-medium text-[#3D2632]">
                <span>Footer HQ Studio Address</span>
                <input
                  type="text"
                  required
                  value={draft.footer.hqAddress}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      footer: { ...p.footer, hqAddress: e.target.value },
                    }))
                  }
                  className="w-full px-3 py-2 text-xs bg-[#FFF9FB] border border-[#F0C8DA] rounded-lg"
                />
              </label>
              <label className="block space-y-1 text-xs font-medium text-[#3D2632]">
                <span>Bottom Copyright Line</span>
                <input
                  type="text"
                  required
                  value={draft.footer.copyrightText}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      footer: { ...p.footer, copyrightText: e.target.value },
                    }))
                  }
                  className="w-full px-3 py-2 text-xs bg-[#FFF9FB] border border-[#F0C8DA] rounded-lg"
                />
              </label>
            </div>
          </div>
        )}

        <div className="pt-3 border-t border-[#FAECF2] flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-bold bg-[#D8005F] text-white hover:bg-[#B80050] disabled:opacity-50 transition-colors cursor-pointer"
          >
            <Save className="w-4 h-4" />
            <span>{saving ? 'Saving...' : 'Save Live Website Changes'}</span>
          </button>
        </div>
      </form>
    </div>
  );
}
