import { useMemo, useState } from 'react';
import type { User } from 'firebase/auth';
import { CheckCircle2, MessageSquarePlus, Star, Trash2, X } from 'lucide-react';
import { LOCATION_MAP, REGIONAL_LOCATIONS } from '../data/showcaseCatalog';
import { signInWithGoogle } from '../lib/firebase';
import { createFeedbackEntry, deleteFeedbackEntry } from '../lib/repository';
import { VALID_DIVISIONS } from '../lib/validators';
import type {
  CitySlug,
  ClientFeedback,
  Division,
} from '../types/modeling';

interface FeedbackSectionProps {
  regionName?: string;
  citySlugFilter?: CitySlug;
  feedbackItems: ClientFeedback[];
  user: User | null;
  isAuthorizedAdmin?: boolean;
  onRefreshPublicData: () => Promise<void>;
  onOpenAdminFeedback?: () => void;
}

export function FeedbackSection({
  regionName = 'India',
  citySlugFilter,
  feedbackItems,
  user,
  isAuthorizedAdmin = false,
  onRefreshPublicData,
  onOpenAdminFeedback,
}: FeedbackSectionProps) {
  const [divisionFilter, setDivisionFilter] = useState<'All' | Division>('All');
  const [showForm, setShowForm] = useState(false);

  const [reviewerName, setReviewerName] = useState(user?.displayName || '');
  const [roleOrCompany, setRoleOrCompany] = useState('');
  const [campaignTitle, setCampaignTitle] = useState('');
  const [citySlug, setCitySlug] = useState<CitySlug | 'all'>(citySlugFilter || 'mumbai');
  const [division, setDivision] = useState<Division>('Editorial');
  const [rating, setRating] = useState<number>(5);
  const [comment, setComment] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [notice, setNotice] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const scopedItems = useMemo(() => {
    if (!citySlugFilter) return feedbackItems;
    const cityMatches = feedbackItems.filter((item) => item.citySlug === citySlugFilter);
    return cityMatches.length > 0 ? cityMatches : feedbackItems;
  }, [feedbackItems, citySlugFilter]);

  const filteredItems = useMemo(() => {
    if (divisionFilter === 'All') return scopedItems;
    return scopedItems.filter((item) => item.division === divisionFilter);
  }, [scopedItems, divisionFilter]);

  const averageRating = useMemo(() => {
    if (scopedItems.length === 0) return '5.0';
    const sum = scopedItems.reduce((acc, item) => acc + item.rating, 0);
    return (sum / scopedItems.length).toFixed(1);
  }, [scopedItems]);

  const handleToggleForm = () => {
    setNotice(null);
    if (!showForm && user?.displayName && !reviewerName) {
      setReviewerName(user.displayName);
    }
    setShowForm((prev) => !prev);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setNotice(null);
    setSubmitting(true);

    try {
      let activeUser = user;
      if (!activeUser) {
        const cred = await signInWithGoogle();
        activeUser = cred.user;
      }

      if (!activeUser || !activeUser.emailVerified) {
        throw new Error('Please complete Google verification before posting feedback.');
      }

      await createFeedbackEntry(activeUser.uid, {
        reviewerName,
        roleOrCompany,
        citySlug,
        division,
        rating,
        campaignTitle,
        comment,
        status: 'published',
      });

      setReviewerName(activeUser.displayName || '');
      setRoleOrCompany('');
      setCampaignTitle('');
      setComment('');
      setRating(5);
      setShowForm(false);
      setNotice({
        type: 'success',
        text: 'Thank you. Your client feedback is now published in the agency directory.',
      });
      await onRefreshPublicData();
    } catch (err) {
      setNotice({
        type: 'error',
        text: err instanceof Error ? err.message : 'Unable to submit feedback right now.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (item: ClientFeedback) => {
    if (item.source !== 'firestore') return;
    setDeletingId(item.id);
    setNotice(null);
    try {
      await deleteFeedbackEntry(item.id);
      setNotice({ type: 'success', text: 'Feedback entry removed.' });
      await onRefreshPublicData();
    } catch (err) {
      setNotice({
        type: 'error',
        text: err instanceof Error ? err.message : 'Unable to remove this entry.',
      });
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <section
      aria-labelledby="client-feedback-heading"
      className="bg-[#FFF5F9] border-t border-[#F4D6E4] py-16"
    >
      <div className="max-w-[1280px] mx-auto px-6 space-y-8">
        {/* Header Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-[#F4D6E4] pb-6">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-semibold tracking-widest uppercase text-[#D8005F]">
              Client &amp; Production Feedback
            </p>
            <h2
              id="client-feedback-heading"
              className="font-editorial text-3xl sm:text-4xl font-semibold text-[#1F1219] leading-tight"
              style={{ textWrap: 'balance' }}
            >
              Trusted by Brands &amp; Casting Directors Across{' '}
              <span className="text-[#D8005F]">{regionName}</span>
            </h2>
            <p className="text-xs sm:text-sm text-[#593F4C]">
              <span className="font-mono tabular-nums font-semibold text-[#1F1219]">
                {averageRating} / 5.0
              </span>{' '}
              Average Rating <span aria-hidden="true">·</span>{' '}
              <span className="font-mono tabular-nums font-semibold text-[#1F1219]">
                {scopedItems.length}
              </span>{' '}
              Verified Studio Reviews <span aria-hidden="true">·</span> Direct Campaign Feedback
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            {isAuthorizedAdmin && onOpenAdminFeedback && (
              <button
                type="button"
                onClick={onOpenAdminFeedback}
                className="px-4 py-2.5 rounded-full text-xs font-semibold bg-white border border-[#D8005F] text-[#D8005F] hover:bg-[#FFF0F6] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                Manage in Admin Studio
              </button>
            )}
            <button
              type="button"
              onClick={handleToggleForm}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold bg-[#D8005F] text-white hover:bg-[#B80050] shadow-xs transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              {showForm ? (
                <>
                  <X className="w-3.5 h-3.5" />
                  <span>Close Form</span>
                </>
              ) : (
                <>
                  <MessageSquarePlus className="w-3.5 h-3.5" />
                  <span>Share Feedback</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Status Banner */}
        {notice && (
          <div
            role="status"
            className={`px-4 py-3 rounded-xl text-sm border flex items-center justify-between gap-4 ${
              notice.type === 'success'
                ? 'bg-white border-[#D8005F] text-[#1F1219]'
                : 'bg-[#FFE5EF] border-[#B80050] text-[#8F003D]'
            }`}
          >
            <div className="flex items-center gap-2">
              {notice.type === 'success' && (
                <CheckCircle2 className="w-4 h-4 shrink-0 text-[#D8005F]" />
              )}
              <span>{notice.text}</span>
            </div>
            <button
              type="button"
              onClick={() => setNotice(null)}
              className="text-xs underline cursor-pointer shrink-0"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Interactive Feedback Submission Panel */}
        {showForm && (
          <form
            onSubmit={handleSubmit}
            className="bg-white border border-[#F4D6E4] rounded-2xl p-6 sm:p-8 space-y-5 shadow-xs"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#FAECF2] pb-4">
              <div>
                <h3 className="font-editorial text-2xl font-semibold text-[#1F1219]">
                  Submit Campaign or Studio Feedback
                </h3>
                <p className="text-xs text-[#6E4F5E]">
                  Share your experience booking talent through our regional studio desks.
                </p>
              </div>
              <div className="flex items-center gap-1" role="group" aria-label="Select rating out of 5 stars">
                {[1, 2, 3, 4, 5].map((starVal) => (
                  <button
                    key={starVal}
                    type="button"
                    aria-label={`Rate ${starVal} stars`}
                    onClick={() => setRating(starVal)}
                    className="p-1 cursor-pointer transition-transform hover:scale-110"
                  >
                    <Star
                      className={`w-5 h-5 ${
                        starVal <= rating
                          ? 'fill-[#D8005F] text-[#D8005F]'
                          : 'text-[#E3C1D1]'
                      }`}
                    />
                  </button>
                ))}
                <span className="ml-2 font-mono tabular-nums text-xs font-semibold text-[#1F1219]">
                  {rating}.0 / 5
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <label className="block space-y-1.5 text-xs font-medium text-[#3D2632]">
                <span>Your Name</span>
                <input
                  type="text"
                  required
                  minLength={2}
                  maxLength={80}
                  value={reviewerName}
                  onChange={(e) => setReviewerName(e.target.value)}
                  placeholder="Rohan Verma"
                  className="w-full px-3 py-2.5 text-sm bg-[#FFF9FB] border border-[#F0C8DA] rounded-lg text-[#1F1219] focus:outline-none focus:border-[#D8005F]"
                />
              </label>

              <label className="block space-y-1.5 text-xs font-medium text-[#3D2632]">
                <span>Role &amp; Brand / Production</span>
                <input
                  type="text"
                  required
                  minLength={2}
                  maxLength={100}
                  value={roleOrCompany}
                  onChange={(e) => setRoleOrCompany(e.target.value)}
                  placeholder="Producer, Lumina Studio"
                  className="w-full px-3 py-2.5 text-sm bg-[#FFF9FB] border border-[#F0C8DA] rounded-lg text-[#1F1219] focus:outline-none focus:border-[#D8005F]"
                />
              </label>

              <label className="block space-y-1.5 text-xs font-medium text-[#3D2632]">
                <span>City Hub</span>
                <select
                  value={citySlug}
                  onChange={(e) => setCitySlug(e.target.value as CitySlug | 'all')}
                  className="w-full px-3 py-2.5 text-sm bg-[#FFF9FB] border border-[#F0C8DA] rounded-lg text-[#1F1219] focus:outline-none focus:border-[#D8005F]"
                >
                  <option value="all">All India</option>
                  {REGIONAL_LOCATIONS.map((loc) => (
                    <option key={loc.slug} value={loc.slug}>
                      {loc.cityName}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block space-y-1.5 text-xs font-medium text-[#3D2632]">
                <span>Division</span>
                <select
                  value={division}
                  onChange={(e) => setDivision(e.target.value as Division)}
                  className="w-full px-3 py-2.5 text-sm bg-[#FFF9FB] border border-[#F0C8DA] rounded-lg text-[#1F1219] focus:outline-none focus:border-[#D8005F]"
                >
                  {VALID_DIVISIONS.map((div) => (
                    <option key={div} value={div}>
                      {div}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <label className="block space-y-1.5 text-xs font-medium text-[#3D2632]">
              <span>Campaign or Shoot Reference</span>
              <input
                type="text"
                required
                minLength={2}
                maxLength={100}
                value={campaignTitle}
                onChange={(e) => setCampaignTitle(e.target.value)}
                placeholder="Autumn Print Lookbook · Mumbai"
                className="w-full px-3 py-2.5 text-sm bg-[#FFF9FB] border border-[#F0C8DA] rounded-lg text-[#1F1219] focus:outline-none focus:border-[#D8005F]"
              />
            </label>

            <label className="block space-y-1.5 text-xs font-medium text-[#3D2632]">
              <div className="flex items-center justify-between gap-2">
                <span>Your Feedback</span>
                <span className="font-mono tabular-nums text-[11px] text-[#7A5969]">
                  {comment.length} / 600
                </span>
              </div>
              <textarea
                rows={3}
                required
                minLength={12}
                maxLength={600}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Share details on portfolio accuracy, studio coordination, punctuality, and shoot execution..."
                className="w-full px-3 py-2.5 text-sm bg-[#FFF9FB] border border-[#F0C8DA] rounded-lg text-[#1F1219] focus:outline-none focus:border-[#D8005F]"
              />
            </label>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
              <p className="text-xs text-[#6E4F5E]">
                {user
                  ? `Posting as verified account (${user.email})`
                  : 'Google account verification completes automatically when posting.'}
              </p>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="px-4 py-2.5 rounded-full text-xs font-semibold border border-[#F0C8DA] text-[#3D2632] hover:bg-[#FFF5F9] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-6 py-2.5 rounded-full text-xs font-bold bg-[#D8005F] text-white hover:bg-[#B80050] disabled:opacity-50 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  {submitting
                    ? 'Publishing...'
                    : user
                    ? 'Publish Feedback'
                    : 'Sign in with Google & Post'}
                </button>
              </div>
            </div>
          </form>
        )}

        {/* Interactive Division Filter Row */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {(['All', ...VALID_DIVISIONS] as const).map((div) => (
            <button
              key={div}
              type="button"
              onClick={() => setDivisionFilter(div)}
              className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                divisionFilter === div
                  ? 'bg-[#D8005F] text-white'
                  : 'bg-white border border-[#F4D6E4] text-[#593F4C] hover:text-[#D8005F]'
              }`}
            >
              {div === 'All' ? `All Reviews (${scopedItems.length})` : div}
            </button>
          ))}
        </div>

        {/* Review Grid */}
        {filteredItems.length === 0 ? (
          <div className="bg-white border border-[#F4D6E4] rounded-2xl p-10 text-center space-y-3">
            <p className="font-editorial text-2xl text-[#1F1219]">
              No reviews in the {divisionFilter} division yet
            </p>
            <button
              type="button"
              onClick={() => setDivisionFilter('All')}
              className="px-5 py-2 rounded-full text-xs font-bold bg-[#D8005F] text-white cursor-pointer"
            >
              Show All Reviews
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredItems.map((item) => {
              const cityDisplay =
                item.citySlug === 'all'
                  ? 'India'
                  : LOCATION_MAP[item.citySlug]?.altLabel ||
                    LOCATION_MAP[item.citySlug]?.cityName ||
                    item.citySlug;
              const canDelete =
                item.source === 'firestore' &&
                (isAuthorizedAdmin || (Boolean(user?.emailVerified) && user?.uid === item.authorId));

              return (
                <article
                  key={item.id}
                  className="bg-white border border-[#F4D6E4] rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-5"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2">
                        <div className="flex items-center gap-0.5" aria-label={`${item.rating} out of 5 stars`}>
                          {[1, 2, 3, 4, 5].map((n) => (
                            <Star
                              key={n}
                              className={`w-4 h-4 ${
                                n <= item.rating
                                  ? 'fill-[#D8005F] text-[#D8005F]'
                                  : 'text-[#E8CBD8]'
                              }`}
                            />
                          ))}
                        </div>
                        <span className="font-mono tabular-nums text-xs font-semibold text-[#1F1219]">
                          {item.rating}.0 / 5
                        </span>
                      </div>

                      <p className="text-xs text-[#6E4F5E]">
                        <span className="font-medium text-[#D8005F]">{item.division}</span>{' '}
                        <span aria-hidden="true">·</span> <span>{cityDisplay}</span>
                      </p>
                    </div>

                    <p className="text-[15px] text-[#3D2632] leading-relaxed">
                      “{item.comment}”
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#FAECF2] flex items-end justify-between gap-4">
                    <div className="space-y-0.5 min-w-0">
                      <p className="font-semibold text-sm text-[#1F1219] truncate">
                        {item.reviewerName}
                      </p>
                      <p className="text-xs text-[#593F4C] truncate">{item.roleOrCompany}</p>
                      <p className="text-xs font-medium text-[#D8005F] truncate">
                        {item.campaignTitle}
                      </p>
                    </div>

                    {canDelete && (
                      <button
                        type="button"
                        disabled={deletingId === item.id}
                        onClick={() => void handleDelete(item)}
                        aria-label={`Delete review by ${item.reviewerName}`}
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#8F003D] hover:underline disabled:opacity-50 cursor-pointer shrink-0"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>{deletingId === item.id ? 'Removing...' : 'Remove'}</span>
                      </button>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
