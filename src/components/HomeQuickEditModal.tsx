import { useEffect, useState } from 'react';
import { ImagePlus, Plus, X } from 'lucide-react';
import {
  LOCATION_MAP,
  REGIONAL_LOCATIONS,
  STUDIO_PRESET_IMAGES,
} from '../data/showcaseCatalog';
import { createBlogPost, createModelProfile, updateBlogPost } from '../lib/repository';
import {
  type BlogInput,
  compressImageToDataUrl,
  type ModelInput,
  VALID_AVAILABILITIES,
  VALID_BLOG_CATEGORIES,
  VALID_DIVISIONS,
} from '../lib/validators';
import type {
  AvailabilityStatus,
  BlogCategory,
  BlogPost,
  CitySlug,
  Division,
  PublishStatus,
  SiteConfig,
} from '../types/modeling';
import { EditorialImage } from './EditorialImage';
import { SiteContentEditor, type SiteEditorSection } from './SiteContentEditor';

export type QuickEditMode =
  | { kind: 'site'; section: SiteEditorSection }
  | { kind: 'article'; post?: BlogPost | null }
  | { kind: 'model' };

interface HomeQuickEditModalProps {
  mode: QuickEditMode | null;
  userId: string;
  siteConfig: SiteConfig;
  onSaveSiteConfig: (next: SiteConfig) => Promise<void>;
  onRefreshPublicData: () => Promise<void>;
  onClose: () => void;
}

export function HomeQuickEditModal({
  mode,
  userId,
  siteConfig,
  onSaveSiteConfig,
  onRefreshPublicData,
  onClose,
}: HomeQuickEditModalProps) {
  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [blogForm, setBlogForm] = useState<BlogInput>({
    title: '',
    category: 'Runway Notes',
    citySlug: 'all',
    coverImageUrl: STUDIO_PRESET_IMAGES[5].url,
    excerpt: '',
    content: '',
    authorName: 'Kavya Editorial Desk',
    readMinutes: 4,
    status: 'published',
  });

  const [modelForm, setModelForm] = useState<ModelInput>({
    fullName: '',
    citySlug: 'noida',
    cityLabel: LOCATION_MAP.noida.cityName,
    division: 'Editorial',
    imageUrl: STUDIO_PRESET_IMAGES[0].url,
    heightCm: 175,
    measurements: '32-24-35',
    shoeSize: 'UK 6',
    hairColor: 'Dark Brown',
    eyeColor: 'Brown',
    bioDetails: '',
    studioAddress: LOCATION_MAP.noida.studioAddress,
    availability: 'Available',
    status: 'published',
    featured: true,
  });

  useEffect(() => {
    setErrorMsg(null);
    if (mode?.kind === 'article') {
      if (mode.post) {
        setBlogForm({
          title: mode.post.title,
          category: mode.post.category,
          citySlug: mode.post.citySlug,
          coverImageUrl: mode.post.coverImageUrl,
          excerpt: mode.post.excerpt,
          content: mode.post.content,
          authorName: mode.post.authorName,
          readMinutes: mode.post.readMinutes,
          status: mode.post.status,
        });
      } else {
        setBlogForm({
          title: '',
          category: 'Runway Notes',
          citySlug: 'all',
          coverImageUrl: STUDIO_PRESET_IMAGES[5].url,
          excerpt: '',
          content: '',
          authorName: 'Kavya Editorial Desk',
          readMinutes: 4,
          status: 'published',
        });
      }
    }
  }, [mode]);

  useEffect(() => {
    if (!mode) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mode, onClose]);

  if (!mode) return null;

  const handleSaveArticle = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setErrorMsg(null);
    try {
      if (mode.kind === 'article' && mode.post && mode.post.source === 'firestore') {
        await updateBlogPost(mode.post.id, blogForm);
      } else {
        await createBlogPost(userId, blogForm);
      }
      await onRefreshPublicData();
      onClose();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to save article.');
    } finally {
      setSaving(false);
    }
  };

  const handleSaveModel = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setErrorMsg(null);
    try {
      await createModelProfile(userId, modelForm);
      await onRefreshPublicData();
      onClose();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to add model.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 bg-[#1F1219]/65 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-white border border-[#F4D6E4] rounded-2xl w-full max-w-4xl max-h-[92vh] overflow-y-auto shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 bg-white border-b border-[#FAECF2] px-6 py-4 flex items-center justify-between gap-4">
          <div>
            <p className="text-[11px] font-bold tracking-widest uppercase text-[#D8005F]">
              Live Admin Editor
            </p>
            <h2 className="font-editorial text-2xl font-semibold text-[#1F1219]">
              {mode.kind === 'site'
                ? 'Edit Website Section, Header, Imagery & Footer'
                : mode.kind === 'article'
                ? mode.post
                  ? 'Edit Article on Homepage'
                  : 'Write & Publish New Article on Homepage'
                : 'Insert New Model onto Showcase'}
            </h2>
          </div>

          <button
            type="button"
            aria-label="Close editor"
            onClick={onClose}
            className="w-9 h-9 rounded-full border border-[#F0C8DA] flex items-center justify-center text-[#593F4C] hover:text-[#D8005F] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 sm:p-7">
          {errorMsg && (
            <div className="mb-4 px-4 py-3 rounded-xl bg-[#FFE5EF] border border-[#B80050] text-xs text-[#8F003D]">
              {errorMsg}
            </div>
          )}

          {mode.kind === 'site' && (
            <SiteContentEditor
              siteConfig={siteConfig}
              initialSection={mode.section}
              onSave={async (next) => {
                await onSaveSiteConfig(next);
              }}
            />
          )}

          {mode.kind === 'article' && (
            <form onSubmit={handleSaveArticle} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-start">
                <div className="sm:col-span-5 aspect-[4/3] bg-[#FFF5F9] border border-[#F4D6E4] rounded-xl overflow-hidden">
                  <EditorialImage
                    src={blogForm.coverImageUrl}
                    alt="Article cover preview"
                    fallbackTitle="Article"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="sm:col-span-7 space-y-2.5">
                  <label className="flex items-center justify-center gap-2 px-3 py-2.5 bg-[#FFF5F9] border border-dashed border-[#D8005F]/60 rounded-lg text-xs font-semibold text-[#D8005F] cursor-pointer">
                    <ImagePlus className="w-4 h-4" />
                    <span>Upload Cover Image from Device</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={async (e) => {
                        const file = e.target.files?.[0];
                        if (!file) return;
                        try {
                          const url = await compressImageToDataUrl(file);
                          setBlogForm((p) => ({ ...p, coverImageUrl: url }));
                        } catch (err) {
                          setErrorMsg(err instanceof Error ? err.message : 'Image error.');
                        }
                      }}
                      className="sr-only"
                    />
                  </label>
                  <input
                    type="text"
                    required
                    value={blogForm.coverImageUrl}
                    onChange={(e) =>
                      setBlogForm((p) => ({ ...p, coverImageUrl: e.target.value }))
                    }
                    placeholder="Or paste cover photo URL..."
                    className="w-full px-3 py-2 text-xs bg-[#FFF9FB] border border-[#F0C8DA] rounded-lg"
                  />
                </div>
              </div>

              <label className="block space-y-1 text-xs font-medium text-[#3D2632]">
                <span>Article Headline</span>
                <input
                  type="text"
                  required
                  value={blogForm.title}
                  onChange={(e) => setBlogForm((p) => ({ ...p, title: e.target.value }))}
                  placeholder="Write your article title..."
                  className="w-full px-3 py-2.5 text-sm bg-[#FFF9FB] border border-[#F0C8DA] rounded-lg"
                />
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <label className="block space-y-1 text-xs font-medium text-[#3D2632]">
                  <span>Category</span>
                  <select
                    value={blogForm.category}
                    onChange={(e) =>
                      setBlogForm((p) => ({ ...p, category: e.target.value as BlogCategory }))
                    }
                    className="w-full px-3 py-2 text-xs bg-[#FFF9FB] border border-[#F0C8DA] rounded-lg"
                  >
                    {VALID_BLOG_CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block space-y-1 text-xs font-medium text-[#3D2632]">
                  <span>City / State Tag</span>
                  <select
                    value={blogForm.citySlug}
                    onChange={(e) =>
                      setBlogForm((p) => ({ ...p, citySlug: e.target.value as CitySlug | 'all' }))
                    }
                    className="w-full px-3 py-2 text-xs bg-[#FFF9FB] border border-[#F0C8DA] rounded-lg"
                  >
                    <option value="all">All Regions</option>
                    {REGIONAL_LOCATIONS.map((l) => (
                      <option key={l.slug} value={l.slug}>
                        {l.cityName}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block space-y-1 text-xs font-medium text-[#3D2632]">
                  <span>Visibility</span>
                  <select
                    value={blogForm.status}
                    onChange={(e) =>
                      setBlogForm((p) => ({ ...p, status: e.target.value as PublishStatus }))
                    }
                    className="w-full px-3 py-2 text-xs bg-[#FFF9FB] border border-[#F0C8DA] rounded-lg"
                  >
                    <option value="published">Published (Show on Homepage)</option>
                    <option value="draft">Draft</option>
                  </select>
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block space-y-1 text-xs font-medium text-[#3D2632]">
                  <span>Author Byline</span>
                  <input
                    type="text"
                    required
                    value={blogForm.authorName}
                    onChange={(e) => setBlogForm((p) => ({ ...p, authorName: e.target.value }))}
                    className="w-full px-3 py-2 text-xs bg-[#FFF9FB] border border-[#F0C8DA] rounded-lg"
                  />
                </label>
                <label className="block space-y-1 text-xs font-medium text-[#3D2632]">
                  <span>Read Time (Minutes)</span>
                  <input
                    type="number"
                    min={1}
                    max={60}
                    required
                    value={blogForm.readMinutes}
                    onChange={(e) =>
                      setBlogForm((p) => ({
                        ...p,
                        readMinutes: Number.parseInt(e.target.value || '4', 10),
                      }))
                    }
                    className="w-full px-3 py-2 text-xs font-mono bg-[#FFF9FB] border border-[#F0C8DA] rounded-lg"
                  />
                </label>
              </div>

              <label className="block space-y-1 text-xs font-medium text-[#3D2632]">
                <span>Short Excerpt</span>
                <textarea
                  rows={2}
                  required
                  value={blogForm.excerpt}
                  onChange={(e) => setBlogForm((p) => ({ ...p, excerpt: e.target.value }))}
                  placeholder="Summary shown on the homepage article card..."
                  className="w-full px-3 py-2 text-sm bg-[#FFF9FB] border border-[#F0C8DA] rounded-lg"
                />
              </label>

              <label className="block space-y-1 text-xs font-medium text-[#3D2632]">
                <span>Full Article Content</span>
                <textarea
                  rows={7}
                  required
                  value={blogForm.content}
                  onChange={(e) => setBlogForm((p) => ({ ...p, content: e.target.value }))}
                  placeholder="Write your full article..."
                  className="w-full px-3 py-2 text-sm bg-[#FFF9FB] border border-[#F0C8DA] rounded-lg"
                />
              </label>

              <button
                type="submit"
                disabled={saving}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full text-xs font-bold bg-[#D8005F] text-white hover:bg-[#B80050] disabled:opacity-50 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>{saving ? 'Publishing...' : 'Publish Article to Homepage & Journal'}</span>
              </button>
            </form>
          )}

          {mode.kind === 'model' && (
            <form onSubmit={handleSaveModel} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-start">
                <div className="sm:col-span-4 aspect-[3/4] bg-[#FFF5F9] border border-[#F4D6E4] rounded-xl overflow-hidden">
                  <EditorialImage
                    src={modelForm.imageUrl}
                    alt="Model portrait preview"
                    fallbackTitle="Model"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="sm:col-span-8 space-y-2.5">
                  <label className="flex items-center justify-center gap-2 px-3 py-2.5 bg-[#FFF5F9] border border-dashed border-[#D8005F]/60 rounded-lg text-xs font-semibold text-[#D8005F] cursor-pointer">
                    <ImagePlus className="w-4 h-4" />
                    <span>Upload Model Photo</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={async (e) => {
                        const file = e.target.files?.[0];
                        if (!file) return;
                        try {
                          const url = await compressImageToDataUrl(file);
                          setModelForm((p) => ({ ...p, imageUrl: url }));
                        } catch (err) {
                          setErrorMsg(err instanceof Error ? err.message : 'Image error.');
                        }
                      }}
                      className="sr-only"
                    />
                  </label>
                  <input
                    type="text"
                    required
                    value={modelForm.imageUrl}
                    onChange={(e) => setModelForm((p) => ({ ...p, imageUrl: e.target.value }))}
                    placeholder="Portrait URL..."
                    className="w-full px-3 py-2 text-xs bg-[#FFF9FB] border border-[#F0C8DA] rounded-lg"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block space-y-1 text-xs font-medium text-[#3D2632]">
                  <span>Full Name</span>
                  <input
                    type="text"
                    required
                    value={modelForm.fullName}
                    onChange={(e) => setModelForm((p) => ({ ...p, fullName: e.target.value }))}
                    className="w-full px-3 py-2 text-sm bg-[#FFF9FB] border border-[#F0C8DA] rounded-lg"
                  />
                </label>

                <label className="block space-y-1 text-xs font-medium text-[#3D2632]">
                  <span>City / State Page</span>
                  <select
                    value={modelForm.citySlug}
                    onChange={(e) => {
                      const slug = e.target.value as CitySlug;
                      const loc = LOCATION_MAP[slug];
                      setModelForm((p) => ({
                        ...p,
                        citySlug: slug,
                        cityLabel: loc.cityName,
                        studioAddress: loc.studioAddress,
                      }));
                    }}
                    className="w-full px-3 py-2 text-sm bg-[#FFF9FB] border border-[#F0C8DA] rounded-lg"
                  >
                    {REGIONAL_LOCATIONS.map((l) => (
                      <option key={l.slug} value={l.slug}>
                        {l.cityName}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <label className="block space-y-1 text-xs font-medium text-[#3D2632]">
                  <span>Division</span>
                  <select
                    value={modelForm.division}
                    onChange={(e) =>
                      setModelForm((p) => ({ ...p, division: e.target.value as Division }))
                    }
                    className="w-full px-3 py-2 text-xs bg-[#FFF9FB] border border-[#F0C8DA] rounded-lg"
                  >
                    {VALID_DIVISIONS.map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block space-y-1 text-xs font-medium text-[#3D2632]">
                  <span>Height (cm)</span>
                  <input
                    type="number"
                    min={130}
                    max={220}
                    required
                    value={modelForm.heightCm}
                    onChange={(e) =>
                      setModelForm((p) => ({
                        ...p,
                        heightCm: Number.parseInt(e.target.value || '175', 10),
                      }))
                    }
                    className="w-full px-3 py-2 text-xs font-mono bg-[#FFF9FB] border border-[#F0C8DA] rounded-lg"
                  />
                </label>

                <label className="block space-y-1 text-xs font-medium text-[#3D2632]">
                  <span>Availability</span>
                  <select
                    value={modelForm.availability}
                    onChange={(e) =>
                      setModelForm((p) => ({
                        ...p,
                        availability: e.target.value as AvailabilityStatus,
                      }))
                    }
                    className="w-full px-3 py-2 text-xs bg-[#FFF9FB] border border-[#F0C8DA] rounded-lg"
                  >
                    {VALID_AVAILABILITIES.map((a) => (
                      <option key={a} value={a}>
                        {a}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <label className="block space-y-1 text-xs font-medium text-[#3D2632]">
                <span>Studio Address</span>
                <input
                  type="text"
                  required
                  value={modelForm.studioAddress}
                  onChange={(e) =>
                    setModelForm((p) => ({ ...p, studioAddress: e.target.value }))
                  }
                  className="w-full px-3 py-2 text-sm bg-[#FFF9FB] border border-[#F0C8DA] rounded-lg"
                />
              </label>

              <label className="block space-y-1 text-xs font-medium text-[#3D2632]">
                <span>Portfolio Bio &amp; Details</span>
                <textarea
                  rows={3}
                  required
                  value={modelForm.bioDetails}
                  onChange={(e) => setModelForm((p) => ({ ...p, bioDetails: e.target.value }))}
                  className="w-full px-3 py-2 text-sm bg-[#FFF9FB] border border-[#F0C8DA] rounded-lg"
                />
              </label>

              <button
                type="submit"
                disabled={saving}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full text-xs font-bold bg-[#D8005F] text-white hover:bg-[#B80050] disabled:opacity-50 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>{saving ? 'Saving...' : 'Add Model to Showcase'}</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
