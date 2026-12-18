import { useCallback, useEffect, useMemo, useState } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { ChevronUp, PhoneCall } from 'lucide-react';
import { AdminStudioPage } from './components/AdminStudioPage';
import { BlogPage } from './components/BlogPage';
import { BookingModal } from './components/BookingModal';
import { CityLocationPage } from './components/CityLocationPage';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Footer } from './components/Footer';
import { FooterInfoModal, type FooterTopic } from './components/FooterInfoModal';
import { HomeQuickEditModal, type QuickEditMode } from './components/HomeQuickEditModal';
import { HomeShowcasePage } from './components/HomeShowcasePage';
import { LocationsDirectoryPage } from './components/LocationsDirectoryPage';
import { ModelDetailModal } from './components/ModelDetailModal';
import { type AppRoute, Navbar } from './components/Navbar';
import {
  DEFAULT_SITE_CONFIG,
  REGIONAL_LOCATIONS,
  STARTER_BLOG_POSTS,
  STARTER_FEEDBACK,
  STARTER_MODELS,
} from './data/showcaseCatalog';
import { auth, PRIMARY_ADMIN_EMAIL, testConnection } from './lib/firebase';
import {
  fetchLocationOffices,
  fetchPublishedBlogPosts,
  fetchPublishedFeedback,
  fetchPublishedModels,
  fetchSiteConfig,
  saveSiteConfig,
} from './lib/repository';
import { VALID_CITY_SLUGS } from './lib/validators';
import type {
  BlogPost,
  CitySlug,
  ClientFeedback,
  LocationOffice,
  ModelProfile,
  SiteConfig,
} from './types/modeling';

function parseRouteFromPath(pathname: string): AppRoute {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean === '/' || clean === '') return { view: 'home' };
  if (clean === '/locations') return { view: 'locations' };
  if (clean.startsWith('/locations/')) {
    const slug = clean.slice('/locations/'.length) as CitySlug;
    if (VALID_CITY_SLUGS.includes(slug)) {
      return { view: 'city', citySlug: slug };
    }
    return { view: 'locations' };
  }
  if (clean === '/blog') return { view: 'blog' };
  if (clean.startsWith('/blog/')) {
    return { view: 'blog', postId: clean.slice('/blog/'.length) };
  }
  if (clean === '/admin') return { view: 'admin' };
  return { view: 'home' };
}

function routeToPath(route: AppRoute): string {
  switch (route.view) {
    case 'home':
      return '/';
    case 'locations':
      return '/locations';
    case 'city':
      return `/locations/${route.citySlug}`;
    case 'blog':
      return route.postId ? `/blog/${route.postId}` : '/blog';
    case 'admin':
      return '/admin';
  }
}

export default function App() {
  const [route, setRoute] = useState<AppRoute>(() =>
    parseRouteFromPath(window.location.pathname)
  );
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);

  const [dbModels, setDbModels] = useState<ModelProfile[]>([]);
  const [dbPosts, setDbPosts] = useState<BlogPost[]>([]);
  const [dbFeedback, setDbFeedback] = useState<ClientFeedback[]>([]);
  const [locations, setLocations] = useState<LocationOffice[]>(REGIONAL_LOCATIONS);
  const [siteConfig, setSiteConfig] = useState<SiteConfig>(DEFAULT_SITE_CONFIG);
  const [loading, setLoading] = useState(true);

  const [selectedModel, setSelectedModel] = useState<ModelProfile | null>(null);
  const [quickEditMode, setQuickEditMode] = useState<QuickEditMode | null>(null);
  const [footerTopic, setFooterTopic] = useState<FooterTopic | null>(null);
  const [bookingState, setBookingState] = useState<{
    open: boolean;
    model?: ModelProfile | null;
    city?: CitySlug;
  }>({ open: false });

  const isAuthorizedAdmin = Boolean(
    user && user.emailVerified && user.email === PRIMARY_ADMIN_EMAIL
  );

  const navigate = useCallback((next: AppRoute) => {
    const nextPath = routeToPath(next);
    if (window.location.pathname !== nextPath) {
      window.history.pushState({}, '', nextPath);
    }
    setRoute(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    const handlePop = () => {
      setRoute(parseRouteFromPath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePop);
    return () => window.removeEventListener('popstate', handlePop);
  }, []);

  useEffect(() => {
    void testConnection();
    const unsub = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
      setAuthReady(true);
    });
    return unsub;
  }, []);

  const refreshPublicData = useCallback(async () => {
    setLoading(true);
    try {
      const [modelsRes, postsRes, feedbackRes, officesRes, configRes] = await Promise.all([
        fetchPublishedModels().catch(() => []),
        fetchPublishedBlogPosts().catch(() => []),
        fetchPublishedFeedback().catch(() => []),
        fetchLocationOffices().catch(() => REGIONAL_LOCATIONS),
        fetchSiteConfig().catch(() => DEFAULT_SITE_CONFIG),
      ]);
      setDbModels(modelsRes);
      setDbPosts(postsRes);
      setDbFeedback(feedbackRes);
      setLocations(officesRes);
      setSiteConfig(configRes);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refreshPublicData();
  }, [refreshPublicData]);

  const handleSaveSiteConfig = useCallback(
    async (nextConfig: SiteConfig) => {
      if (!user) throw new Error('Please sign in as admin to save changes.');
      await saveSiteConfig(user.uid, nextConfig);
      setSiteConfig(nextConfig);
    },
    [user]
  );

  const allModels = useMemo(() => {
    const dbIds = new Set(dbModels.map((m) => m.id));
    const fallbacks = STARTER_MODELS.filter((m) => !dbIds.has(m.id));
    return [...dbModels, ...fallbacks];
  }, [dbModels]);

  const allPosts = useMemo(() => {
    const dbIds = new Set(dbPosts.map((p) => p.id));
    const fallbacks = STARTER_BLOG_POSTS.filter((p) => !dbIds.has(p.id));
    return [...dbPosts, ...fallbacks];
  }, [dbPosts]);

  const allFeedback = useMemo(() => {
    const dbIds = new Set(dbFeedback.map((f) => f.id));
    const fallbacks = STARTER_FEEDBACK.filter((f) => !dbIds.has(f.id));
    return [...dbFeedback, ...fallbacks];
  }, [dbFeedback]);

  return (
    <ErrorBoundary>
      <div className="min-h-screen flex flex-col bg-white text-[#1F1219]">
        <Navbar
          route={route}
          headerConfig={siteConfig.header}
          onNavigate={navigate}
          onOpenBooking={() =>
            setBookingState({
              open: true,
              city: route.view === 'city' ? route.citySlug : 'mumbai',
            })
          }
        />

        <div className="flex-1">
          {route.view === 'home' && (
            <HomeShowcasePage
              models={allModels}
              posts={allPosts}
              feedbackItems={allFeedback}
              locations={locations}
              siteConfig={siteConfig}
              user={user}
              isAuthorizedAdmin={isAuthorizedAdmin}
              loading={loading}
              onRefreshPublicData={refreshPublicData}
              onSelectModel={setSelectedModel}
              onBookModel={(model) =>
                setBookingState({ open: true, model, city: model.citySlug })
              }
              onVisitCity={(citySlug) => navigate({ view: 'city', citySlug })}
              onOpenBlog={(postId) => navigate({ view: 'blog', postId })}
              onOpenLocations={() => navigate({ view: 'locations' })}
              onOpenBooking={() => setBookingState({ open: true, city: 'mumbai' })}
              onGoAdmin={() => navigate({ view: 'admin' })}
              onQuickEdit={isAuthorizedAdmin ? setQuickEditMode : undefined}
            />
          )}

          {route.view === 'locations' && (
            <LocationsDirectoryPage
              locations={locations}
              models={allModels}
              onVisitCity={(citySlug) => navigate({ view: 'city', citySlug })}
              onBookCity={(citySlug) => setBookingState({ open: true, city: citySlug })}
            />
          )}

          {route.view === 'city' && (
            <CityLocationPage
              citySlug={route.citySlug}
              locations={locations}
              models={allModels}
              posts={allPosts}
              feedbackItems={allFeedback}
              user={user}
              isAuthorizedAdmin={isAuthorizedAdmin}
              onRefreshPublicData={refreshPublicData}
              onVisitCity={(citySlug) => navigate({ view: 'city', citySlug })}
              onSelectModel={setSelectedModel}
              onBookModel={(model) =>
                setBookingState({ open: true, model, city: model.citySlug })
              }
              onOpenBooking={(citySlug) => setBookingState({ open: true, city: citySlug })}
              onOpenBlog={(postId) => navigate({ view: 'blog', postId })}
              onGoAdmin={() => navigate({ view: 'admin' })}
              onGoHome={() => navigate({ view: 'home' })}
            />
          )}

          {route.view === 'blog' && (
            <BlogPage
              posts={allPosts}
              locations={locations}
              activePostId={route.postId}
              onSelectPost={(postId) => navigate({ view: 'blog', postId })}
              onVisitCity={(citySlug) => navigate({ view: 'city', citySlug })}
              onGoAdmin={() => navigate({ view: 'admin' })}
            />
          )}

          {route.view === 'admin' && (
            <AdminStudioPage
              user={user}
              authReady={authReady}
              locations={locations}
              siteConfig={siteConfig}
              onSaveSiteConfig={handleSaveSiteConfig}
              onRefreshPublicData={refreshPublicData}
              onVisitCity={(citySlug) => navigate({ view: 'city', citySlug })}
              onGoHome={() => navigate({ view: 'home' })}
            />
          )}
        </div>

        <Footer
          footerConfig={siteConfig.footer}
          isAuthorizedAdmin={isAuthorizedAdmin}
          onNavigate={navigate}
          onVisitCity={(citySlug) => navigate({ view: 'city', citySlug })}
          onOpenBooking={() =>
            setBookingState({
              open: true,
              city: route.view === 'city' ? route.citySlug : 'mumbai',
            })
          }
          onOpenFooterTopic={setFooterTopic}
          onAdminEditFooter={
            isAuthorizedAdmin
              ? () => setQuickEditMode({ kind: 'site', section: 'footer' })
              : undefined
          }
        />

        <FooterInfoModal
          topic={footerTopic}
          onClose={() => setFooterTopic(null)}
          onOpenBooking={() =>
            setBookingState({
              open: true,
              city: route.view === 'city' ? route.citySlug : 'mumbai',
            })
          }
        />

        <ModelDetailModal
          model={selectedModel}
          onClose={() => setSelectedModel(null)}
          onBookModel={(model) => {
            setSelectedModel(null);
            setBookingState({ open: true, model, city: model.citySlug });
          }}
          onVisitCity={(citySlug) => navigate({ view: 'city', citySlug })}
        />

        <BookingModal
          open={bookingState.open}
          initialModel={bookingState.model}
          initialCity={bookingState.city}
          onClose={() => setBookingState({ open: false })}
        />

        {isAuthorizedAdmin && user && (
          <HomeQuickEditModal
            mode={quickEditMode}
            userId={user.uid}
            siteConfig={siteConfig}
            onSaveSiteConfig={handleSaveSiteConfig}
            onRefreshPublicData={refreshPublicData}
            onClose={() => setQuickEditMode(null)}
          />
        )}

        {/* Desktop Floating Quick-Contact & Back-to-Top Dock */}
        <div className="hidden md:flex fixed right-5 bottom-6 z-30 flex-col gap-2.5">
          <button
            type="button"
            aria-label="Open studio booking brief"
            onClick={() =>
              setBookingState({
                open: true,
                city: route.view === 'city' ? route.citySlug : 'mumbai',
              })
            }
            className="w-12 h-12 rounded-full bg-[#D8005F] text-white shadow-lg hover:bg-[#B80050] inline-flex items-center justify-center transition-transform hover:scale-105 cursor-pointer"
          >
            <PhoneCall className="w-5 h-5" />
          </button>
          <button
            type="button"
            aria-label="Scroll back to top"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="w-12 h-12 rounded-full bg-[#182235] text-white shadow-lg hover:bg-[#263552] inline-flex items-center justify-center transition-transform hover:scale-105 cursor-pointer"
          >
            <ChevronUp className="w-5 h-5" />
          </button>
        </div>
      </div>
    </ErrorBoundary>
  );
}
