const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5001/api/v1/public";

export function isVideoFile(url?: string | null): boolean {
  if (!url || typeof url !== 'string') return false;
  return /\.(mp4|webm|mov|m4v|ogg)$/i.test(url.trim());
}

export function getImageDisplayUrl(url?: string | null): string {
  if (!url || typeof url !== 'string' || url.trim() === '') return '';
  if (url.startsWith('http://') || url.startsWith('https://') || url.startsWith('data:')) return url;
  
  if (url.includes('kowdiar')) {
    const match = url.match(/(\d+)/);
    const num = match ? match[1].padStart(2, '0') : '06';
    return `/images/kowdiar_gallery_${num}.webp`;
  }

  if (url.startsWith('/images/')) return url;
  
  const filename = url.split('/').pop() || '';
  if (filename.startsWith('dr_') || filename.startsWith('doctor-') || filename.startsWith('founder-')) {
    return `/images/${filename}`;
  }

  const apiBase = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001/api/v1/public';
  const hostBase = apiBase.replace(/\/api\/v1.*$/, '').replace(/\/+$/, '');
  const cleanPath = url.startsWith('/') ? url : `/${url}`;
  return `${hostBase}${cleanPath}`;
}

export type PaginatedResult<T> = {
  items: T[];
  pagination: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
    hasMore: boolean;
  };
};

async function fetchApiData<T>(endpoint: string, defaultVal: T = [] as any): Promise<T> {
  try {
    const fetchOpts: RequestInit =
      typeof window === "undefined"
        ? ({ next: { revalidate: 120 } } as RequestInit)
        : { cache: "no-store" };

    const res = await fetch(`${API_BASE_URL}${endpoint}`, fetchOpts);
    if (!res.ok) {
      return defaultVal;
    }
    const json = await res.json();
    if (json.success && json.data !== undefined) {
      return json.data;
    }
    return defaultVal;
  } catch (error) {
    console.error(`Error fetching ${endpoint}:`, error);
    return defaultVal;
  }
}

export async function fetchApiDataWithPagination<T>(endpoint: string): Promise<PaginatedResult<T>> {
  const defaultMeta = { total: 0, page: 1, limit: 8, totalPages: 1, hasMore: false };
  try {
    const fetchOpts: RequestInit =
      typeof window === "undefined"
        ? ({ next: { revalidate: 120 } } as RequestInit)
        : { cache: "no-store" };

    const res = await fetch(`${API_BASE_URL}${endpoint}`, fetchOpts);
    if (!res.ok) return { items: [], pagination: defaultMeta };
    const json = await res.json();
    if (json.success && json.data !== undefined) {
      const items = Array.isArray(json.data) ? json.data : [];
      const rawMeta = json.meta || json.pagination || {};
      const total = rawMeta.total ?? items.length;
      const page = rawMeta.page ?? 1;
      const limit = rawMeta.limit ?? (items.length || 8);
      const totalPages = rawMeta.totalPages ?? (Math.ceil(total / limit) || 1);
      const hasMore = rawMeta.hasMore ?? (rawMeta.totalPages !== undefined ? page < rawMeta.totalPages : items.length === limit);

      return {
        items,
        pagination: { total, page, limit, totalPages, hasMore },
      };
    }
    return { items: [], pagination: defaultMeta };
  } catch (error) {
    console.error(`Error fetching ${endpoint}:`, error);
    return { items: [], pagination: defaultMeta };
  }
}

const KATTAKADA_BRANCH_ID = "6ab0c8a42d8f533a19124b7a";

const KATTAKADA_DOCTOR_SCHEDULES: Array<{
  match: (doc: any) => boolean;
  entry: {
    branchId: string;
    branchCode: string;
    branchName: string;
    days: string[];
    timings: string;
    timeSlots: string[];
  };
}> = [
  {
    match: (doc) => {
      const slug = String(doc?.slug || "").toLowerCase();
      const name = String(doc?.name || doc?.title || "").toLowerCase();
      return slug.includes("sreeja") || name.includes("sreeja");
    },
    entry: {
      branchId: KATTAKADA_BRANCH_ID,
      branchCode: "KTK",
      branchName: "Kattakada",
      days: ["Tuesday", "Thursday", "Saturday"],
      timings: "9:30 AM - 5:30 PM",
      timeSlots: [
        "09:30 AM", "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM",
        "12:00 PM", "12:30 PM", "01:00 PM", "01:30 PM", "02:00 PM",
        "02:30 PM", "03:00 PM", "03:30 PM", "04:00 PM", "04:30 PM",
        "05:00 PM", "05:30 PM",
      ],
    },
  },
  {
    match: (doc) => {
      const slug = String(doc?.slug || "").toLowerCase();
      const name = String(doc?.name || doc?.title || "").toLowerCase();
      return slug.includes("krishnakumar") || name.includes("krishnakumar");
    },
    entry: {
      branchId: KATTAKADA_BRANCH_ID,
      branchCode: "KTK",
      branchName: "Kattakada",
      days: ["Sunday"],
      timings: "9:30 AM - 3:00 PM",
      timeSlots: [
        "09:30 AM", "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM",
        "12:00 PM", "12:30 PM", "01:00 PM", "01:30 PM", "02:00 PM",
        "02:30 PM", "03:00 PM",
      ],
    },
  },
];

function isKattakadaAvailabilityEntry(entry: any): boolean {
  if (!entry) return false;
  const bId = typeof entry.branchId === "object" ? entry.branchId?._id : entry.branchId;
  const bCode = String(entry.branchCode || entry.branchId?.code || "").toUpperCase();
  const bName = String(entry.branchName || entry.branchId?.name || "").toLowerCase();
  return bId === KATTAKADA_BRANCH_ID || bCode === "KTK" || bName.includes("kattakada") || bName.includes("susrutha institute");
}

function enrichDoctorAvailability(doc: any) {
  if (!doc || typeof doc !== "object") return doc;
  const rule = KATTAKADA_DOCTOR_SCHEDULES.find((r) => r.match(doc));
  if (!rule) return doc;

  const existing = Array.isArray(doc.availability) ? doc.availability : [];
  const otherBranches = existing.filter((a: any) => !isKattakadaAvailabilityEntry(a));
  return {
    ...doc,
    availability: [rule.entry, ...otherBranches],
  };
}

export async function getPublicDoctors(departmentSlug?: string) {
  const endpoint = departmentSlug ? `/doctors?category=${encodeURIComponent(departmentSlug)}&limit=50` : "/doctors?limit=50";
  const docs = await fetchApiData<any[]>(endpoint, []);
  return Array.isArray(docs) ? docs.map(enrichDoctorAvailability) : [];
}

export async function getPublicDoctorsPaginated(queryParams?: { category?: string; branchCode?: string; search?: string; page?: number; limit?: number }) {
  const params = new URLSearchParams();
  if (queryParams?.category && queryParams.category.toLowerCase() !== "all") params.set("category", queryParams.category);
  if (queryParams?.branchCode) params.set("branchCode", queryParams.branchCode.toUpperCase());
  if (queryParams?.search) params.set("search", queryParams.search);
  params.set("page", String(queryParams?.page || 1));
  params.set("limit", String(queryParams?.limit || 6));
  const result = await fetchApiDataWithPagination<any>(`/doctors?${params.toString()}`);
  return {
    ...result,
    items: Array.isArray(result.items) ? result.items.map(enrichDoctorAvailability) : [],
  };
}

export async function getPublicDoctorsByDepartment(departmentSlug?: string, branchCode?: string) {
  const params = new URLSearchParams({ limit: "50" });
  if (departmentSlug && departmentSlug.toLowerCase() !== "all") {
    params.set("category", departmentSlug);
  }
  if (branchCode) params.set("branchCode", branchCode.toUpperCase());
  const docs = await fetchApiData<any[]>(`/doctors?${params.toString()}`, []);
  return Array.isArray(docs) ? docs.map(enrichDoctorAvailability) : [];
}

export async function getPublicDoctorBySlug(slug: string) {
  const data = await fetchApiData<any>(`/doctors/${encodeURIComponent(slug)}`, null);
  if (data) return enrichDoctorAvailability(data);
  const all = await getPublicDoctors();
  return Array.isArray(all) ? all.find((d: any) => d.slug === slug || d._id === slug || d.id === slug) || null : null;
}

export async function getPublicTreatmentCategories() {
  return fetchApiData<string[]>("/treatment-categories", []);
}

export async function getPublicTreatments(queryParams?: { category?: string; sort?: string; page?: number; limit?: number; search?: string }) {
  if (!queryParams) {
    return fetchApiData<any[]>("/treatments?limit=50", []);
  }
  const params = new URLSearchParams();
  if (queryParams.category) params.set("category", queryParams.category);
  if (queryParams.sort) params.set("sort", queryParams.sort);
  if (queryParams.page) params.set("page", queryParams.page.toString());
  if (queryParams.limit) params.set("limit", queryParams.limit.toString());
  if (queryParams.search) params.set("search", queryParams.search);

  return fetchApiDataWithPagination<any>(`/treatments?${params.toString()}`);
}

export async function getPublicTreatmentBySlug(slug: string) {
  const data = await fetchApiData<any>(`/treatments/${encodeURIComponent(slug)}`, null);
  if (data) return data;
  const all = await getPublicTreatments();
  const items = Array.isArray(all) ? all : (all as any).items || [];
  return items.find((t: any) => t.slug === slug || t._id === slug || t.id === slug) || null;
}

export async function getPublicConditions(queryParams?: { page?: number; limit?: number; category?: string; search?: string }) {
  if (!queryParams) return fetchApiData<any[]>("/conditions?limit=50", []);
  const params = new URLSearchParams();
  if (queryParams.page) params.set("page", String(queryParams.page));
  if (queryParams.limit) params.set("limit", String(queryParams.limit));
  if (queryParams.category) params.set("category", queryParams.category);
  if (queryParams.search) params.set("search", queryParams.search);
  return fetchApiDataWithPagination<any>(`/conditions?${params.toString()}`);
}

export async function getPublicConditionBySlug(slug: string) {
  const data = await fetchApiData<any>(`/conditions/${encodeURIComponent(slug)}`, null);
  if (data) return data;
  const all = await getPublicConditions();
  const items = Array.isArray(all) ? all : (all as any).items || [];
  return items.find((c: any) => c.slug === slug || c._id === slug || c.id === slug) || null;
}

export async function getPublicPackages(queryParams?: { page?: number; limit?: number; category?: string; search?: string }) {
  if (!queryParams) return fetchApiData<any[]>("/packages?limit=50", []);
  const params = new URLSearchParams();
  if (queryParams.page) params.set("page", String(queryParams.page));
  if (queryParams.limit) params.set("limit", String(queryParams.limit));
  if (queryParams.category) params.set("category", queryParams.category);
  if (queryParams.search) params.set("search", queryParams.search);
  return fetchApiDataWithPagination<any>(`/packages?${params.toString()}`);
}

export async function getPublicPackageBySlug(slug: string) {
  const data = await fetchApiData<any>(`/packages/${encodeURIComponent(slug)}`, null);
  if (data) return data;
  const all = await getPublicPackages();
  const items = Array.isArray(all) ? all : (all as any).items || [];
  return items.find((p: any) => p.slug === slug || p._id === slug || p.id === slug) || null;
}

export async function getPublicBlogs(queryParams?: { page?: number; limit?: number; category?: string; search?: string }) {
  if (!queryParams) return fetchApiData<any[]>("/blogs?limit=50", []);
  const params = new URLSearchParams();
  if (queryParams.page) params.set("page", String(queryParams.page));
  if (queryParams.limit) params.set("limit", String(queryParams.limit));
  if (queryParams.category) params.set("category", queryParams.category);
  if (queryParams.search) params.set("search", queryParams.search);
  return fetchApiDataWithPagination<any>(`/blogs?${params.toString()}`);
}

export async function getPublicBlogBySlug(slug: string) {
  const data = await fetchApiData<any>(`/blogs/${encodeURIComponent(slug)}`, null);
  if (data) return data;
  const all = await getPublicBlogs();
  const items = Array.isArray(all) ? all : (all as any).items || [];
  return items.find((b: any) => b.slug === slug || b._id === slug || b.id === slug) || null;
}

export async function getPublicFAQs() {
  return fetchApiData<any[]>("/faqs?limit=50", []);
}

export async function getPublicBranches() {
  return fetchApiData<any[]>("/branches?limit=50", []);
}

export async function getPublicInfrastructure() {
  return fetchApiData<any[]>("/facilities?limit=50", []);
}

export async function getPublicFacilities() {
  return fetchApiData<any[]>("/facilities?limit=50", []);
}

export async function getPublicTestimonials() {
  return fetchApiData<any[]>("/testimonials?limit=50", []);
}

export async function getPublicDepartments() {
  return fetchApiData<any[]>("/departments?limit=50", []);
}

export async function getPublicVideos(queryParams?: { page?: number; limit?: number; category?: string }) {
  if (!queryParams) return fetchApiData<any[]>("/videos?limit=50", []);
  const params = new URLSearchParams();
  if (queryParams.page) params.set("page", String(queryParams.page));
  if (queryParams.limit) params.set("limit", String(queryParams.limit));
  if (queryParams.category) params.set("category", queryParams.category);
  return fetchApiDataWithPagination<any>(`/videos?${params.toString()}`);
}

export async function getPublicMedia() {
  return fetchApiData<any[]>("/media?limit=50", []);
}

export async function getPublicEcosystem() {
  return fetchApiData<any[]>("/ecosystem?limit=50", []);
}

export async function getPublicGalleryAlbums(queryParams?: { page?: number; limit?: number }) {
  if (!queryParams) return fetchApiData<any[]>("/gallery?limit=50", []);
  const params = new URLSearchParams();
  if (queryParams.page) params.set("page", String(queryParams.page));
  if (queryParams.limit) params.set("limit", String(queryParams.limit));
  return fetchApiDataWithPagination<any>(`/gallery?${params.toString()}`);
}

export async function getPublicSettings() {
  return fetchApiData<Record<string, any>>("/settings", {});
}

export async function submitContactEnquiry(payload: {
  name: string;
  phone: string;
  email?: string;
  subject?: string;
  message?: string;
  branchId?: string;
  leadType?: string;
  packageId?: string;
  treatmentId?: string;
  doctorId?: string;
  preferredDate?: string;
  preferredTimeSlot?: string;
}) {
  const res = await fetch(`${API_BASE_URL}/contact`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const data = await res.json().catch(() => null);
  return { ok: res.ok, status: res.status, ...(data || {}) };
}

export async function submitAppointmentBooking(payload: Record<string, any>) {
  const res = await fetch(`${API_BASE_URL}/appointment`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const data = await res.json().catch(() => null);
  return { ok: res.ok, status: res.status, ...(data || {}) };
}
