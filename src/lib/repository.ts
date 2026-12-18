import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import {
  DEFAULT_SITE_CONFIG,
  LOCATION_MAP,
  REGIONAL_LOCATIONS,
  STARTER_BLOG_POSTS,
  STARTER_FEEDBACK,
  STARTER_MODELS,
} from '../data/showcaseCatalog';
import type {
  BlogPost,
  CitySlug,
  ClientFeedback,
  LocationOffice,
  ModelProfile,
  SiteConfig,
} from '../types/modeling';
import { db, handleFirestoreError, OperationType } from './firebase';
import {
  type BlogInput,
  type FeedbackInput,
  generateDocId,
  type ModelInput,
  toSlug,
  validateBlogInput,
  validateFeedbackInput,
  validateModelInput,
  validateSiteConfig,
} from './validators';

export async function fetchPublishedModels(): Promise<ModelProfile[]> {
  const path = 'models';
  try {
    const q = query(
      collection(db, path),
      where('status', '==', 'published'),
      limit(50)
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({
      ...(d.data() as Omit<ModelProfile, 'id'>),
      id: d.id,
      source: 'firestore',
    }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function fetchAllModelsAdmin(): Promise<ModelProfile[]> {
  const path = 'models';
  try {
    const q = query(collection(db, path), limit(50));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({
      ...(d.data() as Omit<ModelProfile, 'id'>),
      id: d.id,
      source: 'firestore',
    }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function createModelProfile(
  uid: string,
  input: ModelInput
): Promise<string> {
  const err = validateModelInput(input);
  if (err) throw new Error(err);

  const id = generateDocId('mdl');
  const path = `models/${id}`;
  const payload = {
    fullName: input.fullName.trim(),
    slug: toSlug(input.fullName, 100),
    citySlug: input.citySlug,
    cityLabel: input.cityLabel.trim() || LOCATION_MAP[input.citySlug].cityName,
    division: input.division,
    imageUrl: input.imageUrl.trim(),
    heightCm: input.heightCm,
    measurements: input.measurements.trim(),
    shoeSize: input.shoeSize.trim(),
    hairColor: input.hairColor.trim(),
    eyeColor: input.eyeColor.trim(),
    bioDetails: input.bioDetails.trim(),
    studioAddress: input.studioAddress.trim(),
    availability: input.availability,
    status: input.status,
    featured: input.featured,
    authorId: uid,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  try {
    await setDoc(doc(db, 'models', id), payload);
    return id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function updateModelProfile(
  id: string,
  input: ModelInput
): Promise<void> {
  const err = validateModelInput(input);
  if (err) throw new Error(err);

  const path = `models/${id}`;
  const payload = {
    fullName: input.fullName.trim(),
    slug: toSlug(input.fullName, 100),
    citySlug: input.citySlug,
    cityLabel: input.cityLabel.trim() || LOCATION_MAP[input.citySlug].cityName,
    division: input.division,
    imageUrl: input.imageUrl.trim(),
    heightCm: input.heightCm,
    measurements: input.measurements.trim(),
    shoeSize: input.shoeSize.trim(),
    hairColor: input.hairColor.trim(),
    eyeColor: input.eyeColor.trim(),
    bioDetails: input.bioDetails.trim(),
    studioAddress: input.studioAddress.trim(),
    availability: input.availability,
    status: input.status,
    featured: input.featured,
    updatedAt: serverTimestamp(),
  };

  try {
    await updateDoc(doc(db, 'models', id), payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteModelProfile(id: string): Promise<void> {
  const path = `models/${id}`;
  try {
    await deleteDoc(doc(db, 'models', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function fetchPublishedBlogPosts(): Promise<BlogPost[]> {
  const path = 'blogPosts';
  try {
    const q = query(
      collection(db, path),
      where('status', '==', 'published'),
      limit(30)
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({
      ...(d.data() as Omit<BlogPost, 'id'>),
      id: d.id,
      source: 'firestore',
    }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function fetchAllBlogPostsAdmin(): Promise<BlogPost[]> {
  const path = 'blogPosts';
  try {
    const q = query(collection(db, path), limit(30));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({
      ...(d.data() as Omit<BlogPost, 'id'>),
      id: d.id,
      source: 'firestore',
    }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function createBlogPost(
  uid: string,
  input: BlogInput
): Promise<string> {
  const err = validateBlogInput(input);
  if (err) throw new Error(err);

  const id = generateDocId('post');
  const path = `blogPosts/${id}`;
  const payload = {
    title: input.title.trim(),
    slug: toSlug(input.title, 140),
    category: input.category,
    citySlug: input.citySlug,
    coverImageUrl: input.coverImageUrl.trim(),
    excerpt: input.excerpt.trim(),
    content: input.content.trim(),
    authorName: input.authorName.trim(),
    readMinutes: input.readMinutes,
    status: input.status,
    authorId: uid,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  try {
    await setDoc(doc(db, 'blogPosts', id), payload);
    return id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function updateBlogPost(
  id: string,
  input: BlogInput
): Promise<void> {
  const err = validateBlogInput(input);
  if (err) throw new Error(err);

  const path = `blogPosts/${id}`;
  const payload = {
    title: input.title.trim(),
    slug: toSlug(input.title, 140),
    category: input.category,
    citySlug: input.citySlug,
    coverImageUrl: input.coverImageUrl.trim(),
    excerpt: input.excerpt.trim(),
    content: input.content.trim(),
    authorName: input.authorName.trim(),
    readMinutes: input.readMinutes,
    status: input.status,
    updatedAt: serverTimestamp(),
  };

  try {
    await updateDoc(doc(db, 'blogPosts', id), payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteBlogPost(id: string): Promise<void> {
  const path = `blogPosts/${id}`;
  try {
    await deleteDoc(doc(db, 'blogPosts', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function fetchLocationOffices(): Promise<LocationOffice[]> {
  const path = 'locations';
  try {
    const q = query(
      collection(db, path),
      where('status', '==', 'published'),
      limit(12)
    );
    const snap = await getDocs(q);
    const bySlug = new Map<CitySlug, LocationOffice>();
    for (const d of snap.docs) {
      const data = d.data() as LocationOffice;
      bySlug.set(d.id as CitySlug, { ...data, slug: d.id as CitySlug });
    }
    return REGIONAL_LOCATIONS.map((base) => {
      const custom = bySlug.get(base.slug);
      return custom ? { ...base, ...custom } : base;
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function saveLocationOffice(
  uid: string,
  office: Pick<
    LocationOffice,
    'slug' | 'cityName' | 'stateName' | 'studioAddress' | 'castingHours' | 'coordinatorName' | 'overview'
  >
): Promise<void> {
  if (office.studioAddress.trim().length < 5 || office.studioAddress.trim().length > 260) {
    throw new Error('Studio address must be between 5 and 260 characters.');
  }
  if (office.overview.trim().length < 10 || office.overview.trim().length > 600) {
    throw new Error('Regional overview must be between 10 and 600 characters.');
  }
  const path = `locations/${office.slug}`;
  try {
    await setDoc(doc(db, 'locations', office.slug), {
      slug: office.slug,
      cityName: office.cityName.trim(),
      stateName: office.stateName.trim(),
      studioAddress: office.studioAddress.trim(),
      castingHours: office.castingHours.trim(),
      coordinatorName: office.coordinatorName.trim(),
      overview: office.overview.trim(),
      status: 'published',
      updatedBy: uid,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function seedStarterCatalog(uid: string): Promise<{ modelsAdded: number; postsAdded: number }> {
  const path = 'models';
  try {
    const batch = writeBatch(db);
    for (const model of STARTER_MODELS) {
      batch.set(doc(db, 'models', model.id), {
        fullName: model.fullName,
        slug: model.slug,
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
        status: 'published',
        featured: model.featured,
        authorId: uid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
    for (const post of STARTER_BLOG_POSTS) {
      batch.set(doc(db, 'blogPosts', post.id), {
        title: post.title,
        slug: post.slug,
        category: post.category,
        citySlug: post.citySlug,
        coverImageUrl: post.coverImageUrl,
        excerpt: post.excerpt,
        content: post.content,
        authorName: post.authorName,
        readMinutes: post.readMinutes,
        status: 'published',
        authorId: uid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
    for (const item of STARTER_FEEDBACK) {
      batch.set(doc(db, 'feedback', item.id), {
        reviewerName: item.reviewerName,
        roleOrCompany: item.roleOrCompany,
        citySlug: item.citySlug,
        division: item.division,
        rating: item.rating,
        campaignTitle: item.campaignTitle,
        comment: item.comment,
        status: 'published',
        authorId: uid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
    await batch.commit();
    return { modelsAdded: STARTER_MODELS.length, postsAdded: STARTER_BLOG_POSTS.length };
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function fetchPublishedFeedback(): Promise<ClientFeedback[]> {
  const path = 'feedback';
  try {
    const q = query(
      collection(db, path),
      where('status', '==', 'published'),
      limit(30)
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({
      ...(d.data() as Omit<ClientFeedback, 'id'>),
      id: d.id,
      source: 'firestore',
    }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function fetchAllFeedbackAdmin(): Promise<ClientFeedback[]> {
  const path = 'feedback';
  try {
    const q = query(collection(db, path), limit(40));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({
      ...(d.data() as Omit<ClientFeedback, 'id'>),
      id: d.id,
      source: 'firestore',
    }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function createFeedbackEntry(
  uid: string,
  input: FeedbackInput
): Promise<string> {
  const err = validateFeedbackInput(input);
  if (err) throw new Error(err);

  const id = generateDocId('fb');
  const path = `feedback/${id}`;
  const payload = {
    reviewerName: input.reviewerName.trim(),
    roleOrCompany: input.roleOrCompany.trim(),
    citySlug: input.citySlug,
    division: input.division,
    rating: input.rating,
    campaignTitle: input.campaignTitle.trim(),
    comment: input.comment.trim(),
    status: input.status,
    authorId: uid,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  try {
    await setDoc(doc(db, 'feedback', id), payload);
    return id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function updateFeedbackEntry(
  id: string,
  input: FeedbackInput
): Promise<void> {
  const err = validateFeedbackInput(input);
  if (err) throw new Error(err);

  const path = `feedback/${id}`;
  const payload = {
    reviewerName: input.reviewerName.trim(),
    roleOrCompany: input.roleOrCompany.trim(),
    citySlug: input.citySlug,
    division: input.division,
    rating: input.rating,
    campaignTitle: input.campaignTitle.trim(),
    comment: input.comment.trim(),
    status: input.status,
    updatedAt: serverTimestamp(),
  };

  try {
    await updateDoc(doc(db, 'feedback', id), payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteFeedbackEntry(id: string): Promise<void> {
  const path = `feedback/${id}`;
  try {
    await deleteDoc(doc(db, 'feedback', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function fetchSiteConfig(): Promise<SiteConfig> {
  const path = 'siteConfig/main';
  try {
    const snap = await getDoc(doc(db, 'siteConfig', 'main'));
    if (!snap.exists()) {
      return DEFAULT_SITE_CONFIG;
    }
    const raw = snap.data() as Partial<SiteConfig>;
    return {
      header: { ...DEFAULT_SITE_CONFIG.header, ...(raw.header || {}) },
      hero: { ...DEFAULT_SITE_CONFIG.hero, ...(raw.hero || {}) },
      spotlight: { ...DEFAULT_SITE_CONFIG.spotlight, ...(raw.spotlight || {}) },
      sections: { ...DEFAULT_SITE_CONFIG.sections, ...(raw.sections || {}) },
      proofStats:
        Array.isArray(raw.proofStats) && raw.proofStats.length === 4
          ? raw.proofStats
          : DEFAULT_SITE_CONFIG.proofStats,
      customArticle: {
        ...DEFAULT_SITE_CONFIG.customArticle,
        ...(raw.customArticle || {}),
      },
      trust: {
        ...DEFAULT_SITE_CONFIG.trust,
        ...(raw.trust || {}),
        items:
          Array.isArray(raw.trust?.items) && raw.trust.items.length === 4
            ? raw.trust.items
            : DEFAULT_SITE_CONFIG.trust.items,
      },
      faq: {
        ...DEFAULT_SITE_CONFIG.faq,
        ...(raw.faq || {}),
        items:
          Array.isArray(raw.faq?.items) && raw.faq.items.length > 0
            ? raw.faq.items
            : DEFAULT_SITE_CONFIG.faq.items,
      },
      ctaBanner: { ...DEFAULT_SITE_CONFIG.ctaBanner, ...(raw.ctaBanner || {}) },
      footer: {
        ...DEFAULT_SITE_CONFIG.footer,
        ...(raw.footer || {}),
        trustStrip:
          Array.isArray(raw.footer?.trustStrip) && raw.footer.trustStrip.length === 4
            ? raw.footer.trustStrip
            : DEFAULT_SITE_CONFIG.footer.trustStrip,
      },
      status: 'published',
      updatedBy: raw.updatedBy,
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function saveSiteConfig(uid: string, config: SiteConfig): Promise<void> {
  const err = validateSiteConfig(config);
  if (err) throw new Error(err);

  const path = 'siteConfig/main';
  try {
    await setDoc(doc(db, 'siteConfig', 'main'), {
      header: config.header,
      hero: config.hero,
      spotlight: config.spotlight,
      sections: config.sections,
      proofStats: config.proofStats,
      customArticle: config.customArticle,
      trust: config.trust,
      faq: config.faq,
      ctaBanner: config.ctaBanner,
      footer: config.footer,
      status: 'published',
      updatedBy: uid,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

