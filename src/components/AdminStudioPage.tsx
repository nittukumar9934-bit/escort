import { useEffect, useState } from 'react';
import type { User } from 'firebase/auth';
import {
  CheckCircle2,
  Edit3,
  ImagePlus,
  LogIn,
  LogOut,
  MapPin,
  Plus,
  Sparkles,
  Star,
  Trash2,
} from 'lucide-react';
import {
  LOCATION_MAP,
  REGIONAL_LOCATIONS,
  STUDIO_PRESET_IMAGES,
} from '../data/showcaseCatalog';
import {
  PRIMARY_ADMIN_EMAIL,
  signInWithGoogle,
  signOutAdmin,
} from '../lib/firebase';
import {
  createBlogPost,
  createFeedbackEntry,
  createModelProfile,
  deleteBlogPost,
  deleteFeedbackEntry,
  deleteModelProfile,
  fetchAllBlogPostsAdmin,
  fetchAllFeedbackAdmin,
  fetchAllModelsAdmin,
  saveLocationOffice,
  seedStarterCatalog,
  updateBlogPost,
  updateFeedbackEntry,
  updateModelProfile,
} from '../lib/repository';
import {
  type BlogInput,
  compressImageToDataUrl,
  type FeedbackInput,
  type ModelInput,
  VALID_AVAILABILITIES,
  VALID_BLOG_CATEGORIES,
  VALID_DIVISIONS,
  VALID_STATUSES,
} from '../lib/validators';
import type {
  AvailabilityStatus,
  BlogCategory,
  BlogPost,
  CitySlug,
  ClientFeedback,
  Division,
  LocationOffice,
  ModelProfile,
  PublishStatus,
  SiteConfig,
} from '../types/modeling';
import { EditorialImage } from './EditorialImage';
import { SiteContentEditor } from './SiteContentEditor';

interface AdminStudioPageProps {
  user: User | null;
  authReady: boolean;
  locations: LocationOffice[];
  siteConfig: SiteConfig;
  onSaveSiteConfig: (next: SiteConfig) => Promise<void>;
  onRefreshPublicData: () => Promise<void>;
  onVisitCity: (citySlug: CitySlug) => void;
  onGoHome: () => void;
}

type AdminTab = 'models' | 'blog' | 'feedback' | 'site' | 'locations';

function createBlankModelForm(citySlug: CitySlug = 'delhi'): ModelInput {
  const loc = LOCATION_MAP[citySlug];
  return {
    fullName: '',
    citySlug,
    cityLabel: loc.cityName,
    division: 'Editorial',
    imageUrl: STUDIO_PRESET_IMAGES[0].url,
    heightCm: 176,
    measurements: '32-24-35',
    shoeSize: 'UK 6',
    hairColor: 'Dark Brown',
    eyeColor: 'Brown',
    bioDetails: '',
    studioAddress: loc.studioAddress,
    availability: 'Available',
    status: 'published',
    featured: true,
  };
}

function createBlankBlogForm(): BlogInput {
  return {
    title: '',
    category: 'Runway Notes',
    citySlug: 'all',
    coverImageUrl: STUDIO_PRESET_IMAGES[5].url,
    excerpt: '',
    content: '',
    authorName: 'Kavya Editorial Desk',
    readMinutes: 4,
    status: 'published',
  };
}

function createBlankFeedbackForm(): FeedbackInput {
  return {
    reviewerName: '',
    roleOrCompany: '',
    citySlug: 'mumbai',
    division: 'Editorial',
    rating: 5,
    campaignTitle: '',
    comment: '',
    status: 'published',
  };
}

export function AdminStudioPage({
  user,
  authReady,
  locations,
  siteConfig,
  onSaveSiteConfig,
  onRefreshPublicData,
  onVisitCity,
  onGoHome,
}: AdminStudioPageProps) {
  const [tab, setTab] = useState<AdminTab>('models');
  const [adminModels, setAdminModels] = useState<ModelProfile[]>([]);
  const [adminPosts, setAdminPosts] = useState<BlogPost[]>([]);
  const [adminFeedbackList, setAdminFeedbackList] = useState<ClientFeedback[]>([]);
  const [loadingList, setLoadingList] = useState(false);

  const [editingModelId, setEditingModelId] = useState<string | null>(null);
  const [modelForm, setModelForm] = useState<ModelInput>(() => createBlankModelForm('delhi'));

  const [editingPostId, setEditingPostId] = useState<string | null>(null);
  const [blogForm, setBlogForm] = useState<BlogInput>(() => createBlankBlogForm());

  const [editingFeedbackId, setEditingFeedbackId] = useState<string | null>(null);
  const [feedbackForm, setFeedbackForm] = useState<FeedbackInput>(() => createBlankFeedbackForm());

  const [selectedOfficeSlug, setSelectedOfficeSlug] = useState<CitySlug>('noida');
  const [officeForm, setOfficeForm] = useState<LocationOffice>(() => LOCATION_MAP.noida);

  const [saving, setSaving] = useState(false);
  const [seeding, setSeeding] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const isAuthorizedAdmin = Boolean(
    user && user.emailVerified && user.email === PRIMARY_ADMIN_EMAIL
  );

  const loadAdminRecords = async () => {
    if (!isAuthorizedAdmin) return;
    setLoadingList(true);
    try {
      const [mList, pList, fList] = await Promise.all([
        fetchAllModelsAdmin(),
        fetchAllBlogPostsAdmin(),
        fetchAllFeedbackAdmin(),
      ]);
      setAdminModels(mList);
      setAdminPosts(pList);
      setAdminFeedbackList(fList);
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err instanceof Error ? err.message : 'Unable to load admin records.',
      });
    } finally {
      setLoadingList(false);
    }
  };

  useEffect(() => {
    if (isAuthorizedAdmin) {
      void loadAdminRecords();
    }
  }, [isAuthorizedAdmin]);

  useEffect(() => {
    const found = locations.find((l) => l.slug === selectedOfficeSlug) || LOCATION_MAP[selectedOfficeSlug];
    setOfficeForm(found);
  }, [selectedOfficeSlug, locations]);

  const handleModelImageUpload = async (file: File | undefined) => {
    if (!file) return;
    setFeedback(null);
    try {
      const compressed = await compressImageToDataUrl(file);
      setModelForm((prev) => ({ ...prev, imageUrl: compressed }));
      setFeedback({ type: 'success', text: 'Portrait processed and ready to save.' });
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err instanceof Error ? err.message : 'Could not process image file.',
      });
    }
  };

  const handleBlogImageUpload = async (file: File | undefined) => {
    if (!file) return;
    setFeedback(null);
    try {
      const compressed = await compressImageToDataUrl(file);
      setBlogForm((prev) => ({ ...prev, coverImageUrl: compressed }));
      setFeedback({ type: 'success', text: 'Cover photo processed and ready to publish.' });
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err instanceof Error ? err.message : 'Could not process image file.',
      });
    }
  };

  const handleSaveModel = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setSaving(true);
    setFeedback(null);
    try {
      if (editingModelId) {
        await updateModelProfile(editingModelId, modelForm);
        setFeedback({ type: 'success', text: `Updated ${modelForm.fullName} in ${modelForm.cityLabel}.` });
      } else {
        await createModelProfile(user.uid, modelForm);
        setFeedback({ type: 'success', text: `Added ${modelForm.fullName} to ${modelForm.cityLabel}.` });
      }
      setEditingModelId(null);
      setModelForm(createBlankModelForm(modelForm.citySlug));
      await Promise.all([loadAdminRecords(), onRefreshPublicData()]);
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err instanceof Error ? err.message : 'Could not save model profile.',
      });
    } finally {
      setSaving(false);
    }
  };

  const handleEditModel = (model: ModelProfile) => {
    setEditingModelId(model.id);
    setModelForm({
      fullName: model.fullName,
      citySlug: model.citySlug,
      cityLabel: model.cityLabel,
      division: model.division,
      imageUrl: model.imageUrl,
      heightCm: model.heightCm,
      measurements: model.measurements,
      shoeSize: model.shoeSize,
      hairColor: model.hairColor,
      eyeColor: model.eyeColor,
      bioDetails: model.bioDetails,
      studioAddress: model.studioAddress,
      availability: model.availability,
      status: model.status,
      featured: model.featured,
    });
    setTab('models');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDeleteModel = async (model: ModelProfile) => {
    setFeedback(null);
    try {
      await deleteModelProfile(model.id);
      if (editingModelId === model.id) {
        setEditingModelId(null);
        setModelForm(createBlankModelForm());
      }
      setFeedback({ type: 'success', text: `Removed ${model.fullName}.` });
      await Promise.all([loadAdminRecords(), onRefreshPublicData()]);
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err instanceof Error ? err.message : 'Could not delete model profile.',
      });
    }
  };

  const handleSaveBlog = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setSaving(true);
    setFeedback(null);
    try {
      if (editingPostId) {
        await updateBlogPost(editingPostId, blogForm);
        setFeedback({ type: 'success', text: `Updated article "${blogForm.title}".` });
      } else {
        await createBlogPost(user.uid, blogForm);
        setFeedback({ type: 'success', text: `Published article "${blogForm.title}".` });
      }
      setEditingPostId(null);
      setBlogForm(createBlankBlogForm());
      await Promise.all([loadAdminRecords(), onRefreshPublicData()]);
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err instanceof Error ? err.message : 'Could not save blog article.',
      });
    } finally {
      setSaving(false);
    }
  };

  const handleEditBlog = (post: BlogPost) => {
    setEditingPostId(post.id);
    setBlogForm({
      title: post.title,
      category: post.category,
      citySlug: post.citySlug,
      coverImageUrl: post.coverImageUrl,
      excerpt: post.excerpt,
      content: post.content,
      authorName: post.authorName,
      readMinutes: post.readMinutes,
      status: post.status,
    });
    setTab('blog');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDeleteBlog = async (post: BlogPost) => {
    setFeedback(null);
    try {
      await deleteBlogPost(post.id);
      if (editingPostId === post.id) {
        setEditingPostId(null);
        setBlogForm(createBlankBlogForm());
      }
      setFeedback({ type: 'success', text: `Removed "${post.title}".` });
      await Promise.all([loadAdminRecords(), onRefreshPublicData()]);
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err instanceof Error ? err.message : 'Could not delete article.',
      });
    }
  };

  const handleSaveFeedbackItem = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setSaving(true);
    setFeedback(null);
    try {
      if (editingFeedbackId) {
        await updateFeedbackEntry(editingFeedbackId, feedbackForm);
        setFeedback({ type: 'success', text: `Updated review from ${feedbackForm.reviewerName}.` });
      } else {
        await createFeedbackEntry(user.uid, feedbackForm);
        setFeedback({ type: 'success', text: `Added review from ${feedbackForm.reviewerName}.` });
      }
      setEditingFeedbackId(null);
      setFeedbackForm(createBlankFeedbackForm());
      await Promise.all([loadAdminRecords(), onRefreshPublicData()]);
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err instanceof Error ? err.message : 'Could not save client feedback.',
      });
    } finally {
      setSaving(false);
    }
  };

  const handleEditFeedbackItem = (item: ClientFeedback) => {
    setEditingFeedbackId(item.id);
    setFeedbackForm({
      reviewerName: item.reviewerName,
      roleOrCompany: item.roleOrCompany,
      citySlug: item.citySlug,
      division: item.division,
      rating: item.rating,
      campaignTitle: item.campaignTitle,
      comment: item.comment,
      status: item.status,
    });
    setTab('feedback');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDeleteFeedbackItem = async (item: ClientFeedback) => {
    setFeedback(null);
    try {
      await deleteFeedbackEntry(item.id);
      if (editingFeedbackId === item.id) {
        setEditingFeedbackId(null);
        setFeedbackForm(createBlankFeedbackForm());
      }
      setFeedback({ type: 'success', text: `Removed review by ${item.reviewerName}.` });
      await Promise.all([loadAdminRecords(), onRefreshPublicData()]);
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err instanceof Error ? err.message : 'Could not delete feedback entry.',
      });
    }
  };

  const handleSaveOffice = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setSaving(true);
    setFeedback(null);
    try {
      await saveLocationOffice(user.uid, {
        slug: officeForm.slug,
        cityName: officeForm.cityName,
        stateName: officeForm.stateName,
        studioAddress: officeForm.studioAddress,
        castingHours: officeForm.castingHours,
        coordinatorName: officeForm.coordinatorName,
        overview: officeForm.overview,
      });
      setFeedback({
        type: 'success',
        text: `Updated ${officeForm.cityName} studio office details.`,
      });
      await onRefreshPublicData();
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err instanceof Error ? err.message : 'Could not save studio address.',
      });
    } finally {
      setSaving(false);
    }
  };

  const handleImportStarter = async () => {
    if (!user) return;
    setSeeding(true);
    setFeedback(null);
    try {
      const res = await seedStarterCatalog(user.uid);
      setFeedback({
        type: 'success',
        text: `Imported ${res.modelsAdded} regional profiles and ${res.postsAdded} journal posts into Firestore.`,
      });
      await Promise.all([loadAdminRecords(), onRefreshPublicData()]);
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err instanceof Error ? err.message : 'Starter import failed.',
      });
    } finally {
      setSeeding(false);
    }
  };

  if (!authReady) {
    return (
      <main className="bg-[#FFF5F9] min-h-screen px-6 py-20 text-center">
        <p className="text-sm text-[#6E4F5E]">Verifying studio authentication...</p>
      </main>
    );
  }

  if (!user) {
    return (
      <main className="bg-[#FFF5F9] min-h-screen px-6 py-16">
        <div className="max-w-xl mx-auto bg-white border border-[#F4D6E4] rounded-2xl p-8 sm:p-10 space-y-6">
          <div className="space-y-2">
            <p className="text-xs font-medium text-[#D8005F]">Agency Management Console</p>
            <h1 className="font-editorial text-4xl font-semibold text-[#1F1219]">
              Admin Studio Sign In
            </h1>
            <p className="text-sm text-[#593F4C] leading-relaxed">
              Sign in with your authorized Google account ({PRIMARY_ADMIN_EMAIL}) to insert model portraits, portfolio details, studio addresses, and journal articles across all eight regional pages.
            </p>
          </div>

          <button
            type="button"
            onClick={() => signInWithGoogle()}
            className="w-full inline-flex items-center justify-center gap-2.5 px-5 py-3 rounded-full text-sm font-bold bg-[#D8005F] text-white hover:bg-[#B80050] transition-colors cursor-pointer"
          >
            <LogIn className="w-4 h-4" />
            <span>Continue with Google</span>
          </button>
        </div>
      </main>
    );
  }

  if (!isAuthorizedAdmin) {
    return (
      <main className="bg-[#FFF5F9] min-h-screen px-6 py-16">
        <div className="max-w-xl mx-auto bg-white border border-[#F4D6E4] rounded-2xl p-8 space-y-5">
          <p className="text-xs text-[#D8005F] font-semibold">Access Restricted</p>
          <h1 className="font-editorial text-3xl font-semibold text-[#1F1219]">
            Admin Permissions Required
          </h1>
          <p className="text-sm text-[#593F4C] leading-relaxed">
            You are signed in as <span className="font-medium text-[#1F1219]">{user.email}</span>. Content publishing is restricted to the agency administrator account (<span className="font-medium text-[#1F1219]">{PRIMARY_ADMIN_EMAIL}</span>).
          </p>
          <button
            type="button"
            onClick={() => signOutAdmin()}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-semibold border border-[#F0C8DA] text-[#1F1219] hover:bg-[#FFF5F9] cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out &amp; Switch Account</span>
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="bg-[#FFF5F9] min-h-screen py-10">
      <div className="max-w-[1280px] mx-auto px-6 space-y-8">
        {/* Studio Top Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#F4D6E4] pb-6">
          <div className="space-y-1">
            <p className="text-xs font-medium text-[#D8005F]">
              Signed in as {user.email}
            </p>
            <h1 className="font-editorial text-4xl font-semibold text-[#1F1219]">
              Kavya Atelier Admin Studio
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onGoHome}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold bg-[#D8005F] text-white hover:bg-[#B80050] cursor-pointer"
            >
              <span>Live Edit on Homepage</span>
            </button>

            <button
              type="button"
              disabled={seeding}
              onClick={handleImportStarter}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold border border-[#F0C8DA] bg-white text-[#1F1219] hover:bg-[#FCE8F0] disabled:opacity-50 cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#D8005F]" />
              <span>{seeding ? 'Importing...' : 'Import Starter Roster to Database'}</span>
            </button>

            <button
              type="button"
              onClick={() => signOutAdmin()}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold border border-[#F0C8DA] bg-white text-[#593F4C] hover:text-[#D8005F] cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>

        {/* Feedback Banner */}
        {feedback && (
          <div
            role="status"
            className={`px-4 py-3 rounded-xl text-sm border flex items-center justify-between gap-4 ${
              feedback.type === 'success'
                ? 'bg-white border-[#D8005F] text-[#1F1219]'
                : 'bg-[#FFE5EF] border-[#B80050] text-[#8F003D]'
            }`}
          >
            <div className="flex items-center gap-2">
              {feedback.type === 'success' && <CheckCircle2 className="w-4 h-4 shrink-0 text-[#D8005F]" />}
              <span>{feedback.text}</span>
            </div>
            <button
              type="button"
              onClick={() => setFeedback(null)}
              className="text-xs underline cursor-pointer"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Workspace Tabs */}
        <div className="flex items-center gap-2 border-b border-[#F4D6E4] pb-4 overflow-x-auto">
          <button
            type="button"
            onClick={() => setTab('models')}
            className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
              tab === 'models'
                ? 'bg-[#D8005F] text-white'
                : 'bg-white border border-[#F4D6E4] text-[#593F4C] hover:text-[#D8005F]'
            }`}
          >
            Models &amp; Roster ({adminModels.length})
          </button>
          <button
            type="button"
            onClick={() => setTab('blog')}
            className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
              tab === 'blog'
                ? 'bg-[#D8005F] text-white'
                : 'bg-white border border-[#F4D6E4] text-[#593F4C] hover:text-[#D8005F]'
            }`}
          >
            Blog / Articles ({adminPosts.length})
          </button>
          <button
            type="button"
            onClick={() => setTab('feedback')}
            className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
              tab === 'feedback'
                ? 'bg-[#D8005F] text-white'
                : 'bg-white border border-[#F4D6E4] text-[#593F4C] hover:text-[#D8005F]'
            }`}
          >
            Client Feedback ({adminFeedbackList.length})
          </button>
          <button
            type="button"
            onClick={() => setTab('site')}
            className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
              tab === 'site'
                ? 'bg-[#D8005F] text-white'
                : 'bg-white border border-[#F4D6E4] text-[#593F4C] hover:text-[#D8005F]'
            }`}
          >
            Homepage, Header &amp; Footer
          </button>
          <button
            type="button"
            onClick={() => setTab('locations')}
            className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
              tab === 'locations'
                ? 'bg-[#D8005F] text-white'
                : 'bg-white border border-[#F4D6E4] text-[#593F4C] hover:text-[#D8005F]'
            }`}
          >
            Regional Studio Addresses (8)
          </button>
        </div>

        {/* TAB 1: MODELS */}
        {tab === 'models' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <form
              onSubmit={handleSaveModel}
              className="lg:col-span-6 bg-white border border-[#F4D6E4] rounded-2xl p-6 sm:p-7 space-y-5"
            >
              <div className="flex items-center justify-between gap-4 border-b border-[#FAECF2] pb-4">
                <h2 className="font-editorial text-2xl font-semibold text-[#1F1219]">
                  {editingModelId ? 'Edit Model Profile' : 'Insert New Model Profile'}
                </h2>
                {editingModelId && (
                  <button
                    type="button"
                    onClick={() => {
                      setEditingModelId(null);
                      setModelForm(createBlankModelForm());
                    }}
                    className="text-xs underline text-[#D8005F] cursor-pointer"
                  >
                    Cancel Edit
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-start">
                <div className="sm:col-span-4 aspect-[3/4] bg-[#FFF5F9] border border-[#F4D6E4] rounded-xl overflow-hidden">
                  <EditorialImage
                    src={modelForm.imageUrl}
                    alt="Model portrait preview"
                    fallbackTitle="Portrait"
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="sm:col-span-8 space-y-3">
                  <label className="block space-y-1 text-xs font-medium text-[#3D2632]">
                    <span>Upload Portrait Photo (JPG / PNG / WebP)</span>
                    <label className="flex items-center justify-center gap-2 px-3 py-2.5 bg-[#FFF5F9] border border-dashed border-[#D8005F]/50 rounded-lg text-xs text-[#D8005F] font-semibold hover:bg-[#FCE8F0] cursor-pointer">
                      <ImagePlus className="w-4 h-4" />
                      <span>Choose Photo from Device</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => void handleModelImageUpload(e.target.files?.[0])}
                        className="sr-only"
                      />
                    </label>
                  </label>

                  <label className="block space-y-1 text-xs font-medium text-[#3D2632]">
                    <span>Or Image URL / Studio Path</span>
                    <input
                      type="text"
                      required
                      value={modelForm.imageUrl}
                      onChange={(e) =>
                        setModelForm((prev) => ({ ...prev, imageUrl: e.target.value }))
                      }
                      placeholder="https://... or /assets/showcase/..."
                      className="w-full px-3 py-2 text-xs bg-[#FFF9FB] border border-[#F0C8DA] rounded-lg text-[#1F1219]"
                    />
                  </label>

                  <label className="block space-y-1 text-xs font-medium text-[#3D2632]">
                    <span>Quick Studio Portrait Preset</span>
                    <select
                      value=""
                      onChange={(e) => {
                        if (e.target.value) {
                          setModelForm((prev) => ({ ...prev, imageUrl: e.target.value }));
                        }
                      }}
                      className="w-full px-3 py-2 text-xs bg-[#FFF9FB] border border-[#F0C8DA] rounded-lg text-[#1F1219]"
                    >
                      <option value="">Select a studio sample portrait...</option>
                      {STUDIO_PRESET_IMAGES.map((preset) => (
                        <option key={preset.url} value={preset.url}>
                          {preset.label}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block space-y-1 text-xs font-medium text-[#3D2632]">
                  <span>Model Full Name</span>
                  <input
                    type="text"
                    required
                    value={modelForm.fullName}
                    onChange={(e) =>
                      setModelForm((prev) => ({ ...prev, fullName: e.target.value }))
                    }
                    placeholder="e.g. Ananya Verma"
                    className="w-full px-3 py-2 text-sm bg-[#FFF9FB] border border-[#F0C8DA] rounded-lg"
                  />
                </label>

                <label className="block space-y-1 text-xs font-medium text-[#3D2632]">
                  <span>State / City Page</span>
                  <select
                    value={modelForm.citySlug}
                    onChange={(e) => {
                      const slug = e.target.value as CitySlug;
                      const loc = LOCATION_MAP[slug];
                      setModelForm((prev) => ({
                        ...prev,
                        citySlug: slug,
                        cityLabel: loc.cityName,
                        studioAddress: editingModelId ? prev.studioAddress : loc.studioAddress,
                      }));
                    }}
                    className="w-full px-3 py-2 text-sm bg-[#FFF9FB] border border-[#F0C8DA] rounded-lg"
                  >
                    {REGIONAL_LOCATIONS.map((loc) => (
                      <option key={loc.slug} value={loc.slug}>
                        {loc.cityName} ({loc.stateName})
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                <label className="block space-y-1 text-xs font-medium text-[#3D2632]">
                  <span>Division</span>
                  <select
                    value={modelForm.division}
                    onChange={(e) =>
                      setModelForm((prev) => ({
                        ...prev,
                        division: e.target.value as Division,
                      }))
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
                      setModelForm((prev) => ({
                        ...prev,
                        heightCm: Number.parseInt(e.target.value || '175', 10),
                      }))
                    }
                    className="w-full px-3 py-2 text-xs font-mono bg-[#FFF9FB] border border-[#F0C8DA] rounded-lg"
                  />
                </label>

                <label className="block space-y-1 text-xs font-medium text-[#3D2632]">
                  <span>Measurements</span>
                  <input
                    type="text"
                    required
                    value={modelForm.measurements}
                    onChange={(e) =>
                      setModelForm((prev) => ({ ...prev, measurements: e.target.value }))
                    }
                    placeholder="32-24-35"
                    className="w-full px-3 py-2 text-xs font-mono bg-[#FFF9FB] border border-[#F0C8DA] rounded-lg"
                  />
                </label>

                <label className="block space-y-1 text-xs font-medium text-[#3D2632]">
                  <span>Shoe Size</span>
                  <input
                    type="text"
                    required
                    value={modelForm.shoeSize}
                    onChange={(e) =>
                      setModelForm((prev) => ({ ...prev, shoeSize: e.target.value }))
                    }
                    placeholder="UK 6"
                    className="w-full px-3 py-2 text-xs font-mono bg-[#FFF9FB] border border-[#F0C8DA] rounded-lg"
                  />
                </label>

                <label className="block space-y-1 text-xs font-medium text-[#3D2632]">
                  <span>Hair</span>
                  <input
                    type="text"
                    required
                    value={modelForm.hairColor}
                    onChange={(e) =>
                      setModelForm((prev) => ({ ...prev, hairColor: e.target.value }))
                    }
                    className="w-full px-3 py-2 text-xs bg-[#FFF9FB] border border-[#F0C8DA] rounded-lg"
                  />
                </label>

                <label className="block space-y-1 text-xs font-medium text-[#3D2632]">
                  <span>Eyes</span>
                  <input
                    type="text"
                    required
                    value={modelForm.eyeColor}
                    onChange={(e) =>
                      setModelForm((prev) => ({ ...prev, eyeColor: e.target.value }))
                    }
                    className="w-full px-3 py-2 text-xs bg-[#FFF9FB] border border-[#F0C8DA] rounded-lg"
                  />
                </label>
              </div>

              <label className="block space-y-1 text-xs font-medium text-[#3D2632]">
                <span>Studio / Representation Address</span>
                <input
                  type="text"
                  required
                  value={modelForm.studioAddress}
                  onChange={(e) =>
                    setModelForm((prev) => ({ ...prev, studioAddress: e.target.value }))
                  }
                  placeholder="Street, Studio / Sector, City, State & Pin"
                  className="w-full px-3 py-2 text-sm bg-[#FFF9FB] border border-[#F0C8DA] rounded-lg"
                />
              </label>

              <label className="block space-y-1 text-xs font-medium text-[#3D2632]">
                <span>Portfolio Details &amp; Editorial Bio</span>
                <textarea
                  rows={4}
                  required
                  value={modelForm.bioDetails}
                  onChange={(e) =>
                    setModelForm((prev) => ({ ...prev, bioDetails: e.target.value }))
                  }
                  placeholder="Runway experience, editorial lookbook credits, brand campaigns..."
                  className="w-full px-3 py-2 text-sm bg-[#FFF9FB] border border-[#F0C8DA] rounded-lg"
                />
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-center">
                <label className="block space-y-1 text-xs font-medium text-[#3D2632]">
                  <span>Availability</span>
                  <select
                    value={modelForm.availability}
                    onChange={(e) =>
                      setModelForm((prev) => ({
                        ...prev,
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

                <label className="block space-y-1 text-xs font-medium text-[#3D2632]">
                  <span>Visibility</span>
                  <select
                    value={modelForm.status}
                    onChange={(e) =>
                      setModelForm((prev) => ({
                        ...prev,
                        status: e.target.value as PublishStatus,
                      }))
                    }
                    className="w-full px-3 py-2 text-xs bg-[#FFF9FB] border border-[#F0C8DA] rounded-lg"
                  >
                    {VALID_STATUSES.map((s) => (
                      <option key={s} value={s}>
                        {s === 'published' ? 'Published' : 'Draft'}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="flex items-center gap-2 pt-4 text-xs font-medium text-[#3D2632] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={modelForm.featured}
                    onChange={(e) =>
                      setModelForm((prev) => ({ ...prev, featured: e.target.checked }))
                    }
                    className="w-4 h-4 accent-[#D8005F]"
                  />
                  <span>Highlight on Roster</span>
                </label>
              </div>

              <button
                type="submit"
                disabled={saving}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full text-xs font-bold bg-[#D8005F] text-white hover:bg-[#B80050] disabled:opacity-50 transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>
                  {saving
                    ? 'Saving...'
                    : editingModelId
                    ? 'Save Model Changes'
                    : 'Publish Model to Showcase'}
                </span>
              </button>
            </form>

            {/* Saved Models List */}
            <div className="lg:col-span-6 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-editorial text-2xl font-semibold text-[#1F1219]">
                  Database Roster Entries
                </h2>
                <span className="text-xs font-mono tabular-nums text-[#7A5969]">
                  {adminModels.length} Saved
                </span>
              </div>

              {loadingList ? (
                <div className="bg-white border border-[#F4D6E4] rounded-2xl p-8 text-center text-sm text-[#6E4F5E]">
                  Loading database roster...
                </div>
              ) : adminModels.length === 0 ? (
                <div className="bg-white border border-[#F4D6E4] rounded-2xl p-8 space-y-3">
                  <p className="font-editorial text-2xl text-[#1F1219]">
                    No custom database profiles yet
                  </p>
                  <p className="text-sm text-[#593F4C] leading-relaxed">
                    Add a new model using the form on the left, or click “Import Starter Roster to Database” above to load all eight regional starter profiles into Firestore for editing.
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {adminModels.map((m) => (
                    <div
                      key={m.id}
                      className="bg-white border border-[#F4D6E4] rounded-xl p-4 flex items-start gap-4"
                    >
                      <div className="w-16 h-20 bg-[#FFF5F9] rounded-lg shrink-0 overflow-hidden">
                        <EditorialImage
                          src={m.imageUrl}
                          alt={m.fullName}
                          fallbackTitle={m.fullName}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      <div className="flex-1 min-w-0 space-y-1">
                        <div className="flex items-center justify-between gap-2">
                          <h3 className="font-editorial text-xl font-semibold text-[#1F1219] truncate">
                            {m.fullName}
                          </h3>
                          <span className="text-xs font-mono text-[#D8005F] shrink-0">
                            {m.status === 'published' ? 'Published' : 'Draft'}
                          </span>
                        </div>
                        <p className="text-xs text-[#593F4C]">
                          {m.division} ·{' '}
                          <button
                            type="button"
                            onClick={() => onVisitCity(m.citySlug)}
                            className="underline decoration-[#F0C8DA] hover:text-[#D8005F] cursor-pointer"
                          >
                            {m.cityLabel}
                          </button>{' '}
                          · <span className="font-mono tabular-nums">{m.heightCm} cm</span>
                        </p>
                        <p className="text-xs text-[#7A5969] flex items-center gap-1 truncate">
                          <MapPin className="w-3 h-3 shrink-0 text-[#D8005F]" />
                          <span className="truncate">{m.studioAddress}</span>
                        </p>
                        <div className="flex items-center gap-3 pt-2">
                          <button
                            type="button"
                            onClick={() => handleEditModel(m)}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-[#D8005F] hover:text-[#9E0045] cursor-pointer"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                            <span>Edit</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteModel(m)}
                            className="inline-flex items-center gap-1 text-xs font-medium text-[#7A5969] hover:text-[#B80050] cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>Delete</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 2: BLOG POSTS */}
        {tab === 'blog' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <form
              onSubmit={handleSaveBlog}
              className="lg:col-span-6 bg-white border border-[#F4D6E4] rounded-2xl p-6 sm:p-7 space-y-5"
            >
              <div className="flex items-center justify-between gap-4 border-b border-[#FAECF2] pb-4">
                <h2 className="font-editorial text-2xl font-semibold text-[#1F1219]">
                  {editingPostId ? 'Edit Journal Article' : 'Create Blog / Journal Article'}
                </h2>
                {editingPostId && (
                  <button
                    type="button"
                    onClick={() => {
                      setEditingPostId(null);
                      setBlogForm(createBlankBlogForm());
                    }}
                    className="text-xs underline text-[#D8005F] cursor-pointer"
                  >
                    Cancel Edit
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-start">
                <div className="sm:col-span-5 aspect-[4/3] bg-[#FFF5F9] border border-[#F4D6E4] rounded-xl overflow-hidden">
                  <EditorialImage
                    src={blogForm.coverImageUrl}
                    alt="Article cover preview"
                    fallbackTitle="Article"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="sm:col-span-7 space-y-3">
                  <label className="block space-y-1 text-xs font-medium text-[#3D2632]">
                    <span>Upload Cover Photo</span>
                    <label className="flex items-center justify-center gap-2 px-3 py-2.5 bg-[#FFF5F9] border border-dashed border-[#D8005F]/50 rounded-lg text-xs text-[#D8005F] font-semibold hover:bg-[#FCE8F0] cursor-pointer">
                      <ImagePlus className="w-4 h-4" />
                      <span>Choose Cover Image</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => void handleBlogImageUpload(e.target.files?.[0])}
                        className="sr-only"
                      />
                    </label>
                  </label>

                  <label className="block space-y-1 text-xs font-medium text-[#3D2632]">
                    <span>Or Cover Image URL</span>
                    <input
                      type="text"
                      required
                      value={blogForm.coverImageUrl}
                      onChange={(e) =>
                        setBlogForm((prev) => ({ ...prev, coverImageUrl: e.target.value }))
                      }
                      className="w-full px-3 py-2 text-xs bg-[#FFF9FB] border border-[#F0C8DA] rounded-lg"
                    />
                  </label>
                </div>
              </div>

              <label className="block space-y-1 text-xs font-medium text-[#3D2632]">
                <span>Article Headline</span>
                <input
                  type="text"
                  required
                  value={blogForm.title}
                  onChange={(e) =>
                    setBlogForm((prev) => ({ ...prev, title: e.target.value }))
                  }
                  placeholder="e.g. Mumbai Resort Season Lookbook Casting Schedule"
                  className="w-full px-3 py-2 text-sm bg-[#FFF9FB] border border-[#F0C8DA] rounded-lg"
                />
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block space-y-1 text-xs font-medium text-[#3D2632]">
                  <span>Category</span>
                  <select
                    value={blogForm.category}
                    onChange={(e) =>
                      setBlogForm((prev) => ({
                        ...prev,
                        category: e.target.value as BlogCategory,
                      }))
                    }
                    className="w-full px-3 py-2 text-xs bg-[#FFF9FB] border border-[#F0C8DA] rounded-lg"
                  >
                    {VALID_BLOG_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block space-y-1 text-xs font-medium text-[#3D2632]">
                  <span>Region Spotlight</span>
                  <select
                    value={blogForm.citySlug}
                    onChange={(e) =>
                      setBlogForm((prev) => ({
                        ...prev,
                        citySlug: e.target.value as CitySlug | 'all',
                      }))
                    }
                    className="w-full px-3 py-2 text-xs bg-[#FFF9FB] border border-[#F0C8DA] rounded-lg"
                  >
                    <option value="all">All Regions</option>
                    {REGIONAL_LOCATIONS.map((loc) => (
                      <option key={loc.slug} value={loc.slug}>
                        {loc.cityName}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <label className="block space-y-1 text-xs font-medium text-[#3D2632]">
                  <span>Author Byline</span>
                  <input
                    type="text"
                    required
                    value={blogForm.authorName}
                    onChange={(e) =>
                      setBlogForm((prev) => ({ ...prev, authorName: e.target.value }))
                    }
                    className="w-full px-3 py-2 text-xs bg-[#FFF9FB] border border-[#F0C8DA] rounded-lg"
                  />
                </label>

                <label className="block space-y-1 text-xs font-medium text-[#3D2632]">
                  <span>Read Time (min)</span>
                  <input
                    type="number"
                    min={1}
                    max={60}
                    required
                    value={blogForm.readMinutes}
                    onChange={(e) =>
                      setBlogForm((prev) => ({
                        ...prev,
                        readMinutes: Number.parseInt(e.target.value || '4', 10),
                      }))
                    }
                    className="w-full px-3 py-2 text-xs font-mono bg-[#FFF9FB] border border-[#F0C8DA] rounded-lg"
                  />
                </label>

                <label className="block space-y-1 text-xs font-medium text-[#3D2632]">
                  <span>Visibility</span>
                  <select
                    value={blogForm.status}
                    onChange={(e) =>
                      setBlogForm((prev) => ({
                        ...prev,
                        status: e.target.value as PublishStatus,
                      }))
                    }
                    className="w-full px-3 py-2 text-xs bg-[#FFF9FB] border border-[#F0C8DA] rounded-lg"
                  >
                    <option value="published">Published</option>
                    <option value="draft">Draft</option>
                  </select>
                </label>
              </div>

              <label className="block space-y-1 text-xs font-medium text-[#3D2632]">
                <span>Short Excerpt</span>
                <textarea
                  rows={2}
                  required
                  value={blogForm.excerpt}
                  onChange={(e) =>
                    setBlogForm((prev) => ({ ...prev, excerpt: e.target.value }))
                  }
                  placeholder="Concise editorial deck summary..."
                  className="w-full px-3 py-2 text-sm bg-[#FFF9FB] border border-[#F0C8DA] rounded-lg"
                />
              </label>

              <label className="block space-y-1 text-xs font-medium text-[#3D2632]">
                <span>Full Article Content</span>
                <textarea
                  rows={7}
                  required
                  value={blogForm.content}
                  onChange={(e) =>
                    setBlogForm((prev) => ({ ...prev, content: e.target.value }))
                  }
                  placeholder="Write the full editorial article..."
                  className="w-full px-3 py-2 text-sm bg-[#FFF9FB] border border-[#F0C8DA] rounded-lg"
                />
              </label>

              <button
                type="submit"
                disabled={saving}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full text-xs font-bold bg-[#D8005F] text-white hover:bg-[#B80050] disabled:opacity-50 transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>
                  {saving
                    ? 'Saving...'
                    : editingPostId
                    ? 'Update Journal Article'
                    : 'Publish to Blog Page'}
                </span>
              </button>
            </form>

            <div className="lg:col-span-6 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-editorial text-2xl font-semibold text-[#1F1219]">
                  Database Journal Articles
                </h2>
                <span className="text-xs font-mono tabular-nums text-[#7A5969]">
                  {adminPosts.length} Saved
                </span>
              </div>

              {adminPosts.length === 0 ? (
                <div className="bg-white border border-[#F4D6E4] rounded-2xl p-8 space-y-2">
                  <p className="font-editorial text-2xl text-[#1F1219]">
                    No custom journal articles saved yet
                  </p>
                  <p className="text-sm text-[#593F4C]">
                    Write a new blog article on the left or import the starter catalog above.
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {adminPosts.map((post) => (
                    <div
                      key={post.id}
                      className="bg-white border border-[#F4D6E4] rounded-xl p-4 flex items-start gap-4"
                    >
                      <div className="w-24 h-18 bg-[#FFF5F9] rounded-lg shrink-0 overflow-hidden">
                        <EditorialImage
                          src={post.coverImageUrl}
                          alt={post.title}
                          fallbackTitle={post.category}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0 space-y-1">
                        <div className="flex items-center justify-between gap-2">
                          <h3 className="font-editorial text-lg font-semibold text-[#1F1219] truncate">
                            {post.title}
                          </h3>
                          <span className="text-xs font-mono text-[#D8005F] shrink-0">
                            {post.status === 'published' ? 'Published' : 'Draft'}
                          </span>
                        </div>
                        <p className="text-xs text-[#593F4C]">
                          {post.category} · {post.readMinutes} min · {post.authorName}
                        </p>
                        <div className="flex items-center gap-3 pt-1.5">
                          <button
                            type="button"
                            onClick={() => handleEditBlog(post)}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-[#D8005F] hover:text-[#9E0045] cursor-pointer"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                            <span>Edit</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteBlog(post)}
                            className="inline-flex items-center gap-1 text-xs font-medium text-[#7A5969] hover:text-[#B80050] cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>Delete</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 3: REGIONAL STUDIO ADDRESSES */}
        {tab === 'locations' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4 space-y-2">
              <p className="text-xs font-medium text-[#7A5969] mb-3">Select City / State Office</p>
              {locations.map((loc) => (
                <button
                  key={loc.slug}
                  type="button"
                  onClick={() => setSelectedOfficeSlug(loc.slug)}
                  className={`w-full text-left p-4 rounded-xl border transition-colors cursor-pointer ${
                    selectedOfficeSlug === loc.slug
                      ? 'bg-[#D8005F] border-[#D8005F] text-white'
                      : 'bg-white border-[#F4D6E4] text-[#1F1219] hover:border-[#D8005F]'
                  }`}
                >
                  <p className="font-editorial text-xl font-semibold">{loc.cityName}</p>
                  <p
                    className={`text-xs mt-0.5 ${
                      selectedOfficeSlug === loc.slug ? 'text-white/85' : 'text-[#6E4F5E]'
                    }`}
                  >
                    {loc.stateName}
                  </p>
                </button>
              ))}
            </div>

            <form
              onSubmit={handleSaveOffice}
              className="lg:col-span-8 bg-white border border-[#F4D6E4] rounded-2xl p-6 sm:p-8 space-y-5"
            >
              <div className="flex items-center justify-between gap-4 border-b border-[#FAECF2] pb-4">
                <div>
                  <p className="text-xs font-medium text-[#D8005F]">{officeForm.stateName}</p>
                  <h2 className="font-editorial text-3xl font-semibold text-[#1F1219]">
                    {officeForm.cityName} Studio Office
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => onVisitCity(officeForm.slug)}
                  className="text-xs font-semibold underline text-[#D8005F] hover:text-[#9E0045] cursor-pointer"
                >
                  Open Public Page
                </button>
              </div>

              <label className="block space-y-1 text-xs font-medium text-[#3D2632]">
                <span>Studio Representation Address</span>
                <input
                  type="text"
                  required
                  value={officeForm.studioAddress}
                  onChange={(e) =>
                    setOfficeForm((prev) => ({ ...prev, studioAddress: e.target.value }))
                  }
                  className="w-full px-3 py-2.5 text-sm bg-[#FFF9FB] border border-[#F0C8DA] rounded-lg"
                />
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block space-y-1 text-xs font-medium text-[#3D2632]">
                  <span>Casting Hours</span>
                  <input
                    type="text"
                    required
                    value={officeForm.castingHours}
                    onChange={(e) =>
                      setOfficeForm((prev) => ({ ...prev, castingHours: e.target.value }))
                    }
                    className="w-full px-3 py-2.5 text-sm bg-[#FFF9FB] border border-[#F0C8DA] rounded-lg"
                  />
                </label>

                <label className="block space-y-1 text-xs font-medium text-[#3D2632]">
                  <span>Regional Coordinator</span>
                  <input
                    type="text"
                    required
                    value={officeForm.coordinatorName}
                    onChange={(e) =>
                      setOfficeForm((prev) => ({ ...prev, coordinatorName: e.target.value }))
                    }
                    className="w-full px-3 py-2.5 text-sm bg-[#FFF9FB] border border-[#F0C8DA] rounded-lg"
                  />
                </label>
              </div>

              <label className="block space-y-1 text-xs font-medium text-[#3D2632]">
                <span>Regional Division Overview</span>
                <textarea
                  rows={4}
                  required
                  value={officeForm.overview}
                  onChange={(e) =>
                    setOfficeForm((prev) => ({ ...prev, overview: e.target.value }))
                  }
                  className="w-full px-3 py-2.5 text-sm bg-[#FFF9FB] border border-[#F0C8DA] rounded-lg"
                />
              </label>

              <button
                type="submit"
                disabled={saving}
                className="px-6 py-3 rounded-full text-xs font-bold bg-[#D8005F] text-white hover:bg-[#B80050] disabled:opacity-50 transition-colors cursor-pointer"
              >
                {saving ? 'Updating Office...' : `Save ${officeForm.cityName} Office Address`}
              </button>
            </form>
          </div>
        )}

        {/* TAB 4: HOMEPAGE, HEADER & FOOTER */}
        {tab === 'site' && (
          <div className="bg-white border border-[#F4D6E4] rounded-2xl p-6 sm:p-8">
            <SiteContentEditor
              siteConfig={siteConfig}
              initialSection="hero"
              onSave={onSaveSiteConfig}
            />
          </div>
        )}

        {/* TAB 5: CLIENT FEEDBACK */}
        {tab === 'feedback' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <form
              onSubmit={handleSaveFeedbackItem}
              className="lg:col-span-6 bg-white border border-[#F4D6E4] rounded-2xl p-6 sm:p-7 space-y-5"
            >
              <div className="flex items-center justify-between gap-4 border-b border-[#FAECF2] pb-4">
                <h2 className="font-editorial text-2xl font-semibold text-[#1F1219]">
                  {editingFeedbackId ? 'Edit Client Feedback' : 'Add Client Testimonial'}
                </h2>
                {editingFeedbackId && (
                  <button
                    type="button"
                    onClick={() => {
                      setEditingFeedbackId(null);
                      setFeedbackForm(createBlankFeedbackForm());
                    }}
                    className="text-xs underline text-[#D8005F] cursor-pointer"
                  >
                    Cancel Edit
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block space-y-1 text-xs font-medium text-[#3D2632]">
                  <span>Reviewer Name</span>
                  <input
                    type="text"
                    required
                    value={feedbackForm.reviewerName}
                    onChange={(e) =>
                      setFeedbackForm((prev) => ({ ...prev, reviewerName: e.target.value }))
                    }
                    placeholder="Meera Sanghvi"
                    className="w-full px-3 py-2 text-sm bg-[#FFF9FB] border border-[#F0C8DA] rounded-lg"
                  />
                </label>

                <label className="block space-y-1 text-xs font-medium text-[#3D2632]">
                  <span>Role &amp; Organization</span>
                  <input
                    type="text"
                    required
                    value={feedbackForm.roleOrCompany}
                    onChange={(e) =>
                      setFeedbackForm((prev) => ({ ...prev, roleOrCompany: e.target.value }))
                    }
                    placeholder="Creative Director, Solis Atelier"
                    className="w-full px-3 py-2 text-sm bg-[#FFF9FB] border border-[#F0C8DA] rounded-lg"
                  />
                </label>
              </div>

              <label className="block space-y-1 text-xs font-medium text-[#3D2632]">
                <span>Campaign / Shoot Reference</span>
                <input
                  type="text"
                  required
                  value={feedbackForm.campaignTitle}
                  onChange={(e) =>
                    setFeedbackForm((prev) => ({ ...prev, campaignTitle: e.target.value }))
                  }
                  placeholder="Autumn Couture Showcase"
                  className="w-full px-3 py-2 text-sm bg-[#FFF9FB] border border-[#F0C8DA] rounded-lg"
                />
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <label className="block space-y-1 text-xs font-medium text-[#3D2632]">
                  <span>City Hub</span>
                  <select
                    value={feedbackForm.citySlug}
                    onChange={(e) =>
                      setFeedbackForm((prev) => ({
                        ...prev,
                        citySlug: e.target.value as CitySlug | 'all',
                      }))
                    }
                    className="w-full px-3 py-2 text-sm bg-[#FFF9FB] border border-[#F0C8DA] rounded-lg"
                  >
                    <option value="all">All India</option>
                    {REGIONAL_LOCATIONS.map((loc) => (
                      <option key={loc.slug} value={loc.slug}>
                        {loc.cityName}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block space-y-1 text-xs font-medium text-[#3D2632]">
                  <span>Division</span>
                  <select
                    value={feedbackForm.division}
                    onChange={(e) =>
                      setFeedbackForm((prev) => ({
                        ...prev,
                        division: e.target.value as Division,
                      }))
                    }
                    className="w-full px-3 py-2 text-sm bg-[#FFF9FB] border border-[#F0C8DA] rounded-lg"
                  >
                    {VALID_DIVISIONS.map((div) => (
                      <option key={div} value={div}>
                        {div}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block space-y-1 text-xs font-medium text-[#3D2632]">
                  <span>Status</span>
                  <select
                    value={feedbackForm.status}
                    onChange={(e) =>
                      setFeedbackForm((prev) => ({
                        ...prev,
                        status: e.target.value as PublishStatus,
                      }))
                    }
                    className="w-full px-3 py-2 text-sm bg-[#FFF9FB] border border-[#F0C8DA] rounded-lg"
                  >
                    {VALID_STATUSES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <div className="space-y-1">
                <span className="block text-xs font-medium text-[#3D2632]">Star Rating</span>
                <div className="flex items-center gap-1.5">
                  {[1, 2, 3, 4, 5].map((starVal) => (
                    <button
                      key={starVal}
                      type="button"
                      onClick={() => setFeedbackForm((prev) => ({ ...prev, rating: starVal }))}
                      className="p-1 cursor-pointer"
                    >
                      <Star
                        className={`w-5 h-5 ${
                          starVal <= feedbackForm.rating
                            ? 'fill-[#D8005F] text-[#D8005F]'
                            : 'text-[#E3C1D1]'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <label className="block space-y-1 text-xs font-medium text-[#3D2632]">
                <span>Feedback Message</span>
                <textarea
                  rows={4}
                  required
                  minLength={12}
                  maxLength={600}
                  value={feedbackForm.comment}
                  onChange={(e) =>
                    setFeedbackForm((prev) => ({ ...prev, comment: e.target.value }))
                  }
                  placeholder="Describe booking responsiveness, portfolio accuracy, and shoot outcomes..."
                  className="w-full px-3 py-2 text-sm bg-[#FFF9FB] border border-[#F0C8DA] rounded-lg"
                />
              </label>

              <button
                type="submit"
                disabled={saving}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full text-xs font-bold bg-[#D8005F] text-white hover:bg-[#B80050] disabled:opacity-50 transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>
                  {saving
                    ? 'Saving...'
                    : editingFeedbackId
                    ? 'Update Client Feedback'
                    : 'Publish Client Feedback'}
                </span>
              </button>
            </form>

            <div className="lg:col-span-6 space-y-4">
              <h3 className="font-editorial text-2xl font-semibold text-[#1F1219]">
                Stored Feedback ({adminFeedbackList.length})
              </h3>
              {adminFeedbackList.length === 0 ? (
                <div className="bg-white border border-[#F4D6E4] rounded-2xl p-8 text-sm text-[#593F4C]">
                  No feedback saved in Firestore yet. Public visitors see the starter reviews until you or verified clients submit entries here.
                </div>
              ) : (
                <div className="space-y-3">
                  {adminFeedbackList.map((item) => (
                    <div
                      key={item.id}
                      className="bg-white border border-[#F4D6E4] rounded-xl p-4 space-y-2.5"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="font-semibold text-sm text-[#1F1219]">
                            {item.reviewerName} ·{' '}
                            <span className="font-mono tabular-nums text-[#D8005F]">
                              {item.rating}.0 / 5
                            </span>
                          </p>
                          <p className="text-xs text-[#593F4C]">
                            {item.roleOrCompany} · {item.division} · {item.status}
                          </p>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() => handleEditFeedbackItem(item)}
                            className="inline-flex items-center gap-1 text-xs font-medium text-[#1F1219] hover:text-[#D8005F] cursor-pointer"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                            <span>Edit</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => void handleDeleteFeedbackItem(item)}
                            className="inline-flex items-center gap-1 text-xs font-medium text-[#9E0045] hover:underline cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>Delete</span>
                          </button>
                        </div>
                      </div>
                      <p className="text-xs text-[#3D2632] leading-relaxed">“{item.comment}”</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
