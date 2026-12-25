export const DIRECTORY_PATH = "/specialists";
export const MAX_SEARCH_LENGTH = 80;
export const MAX_FEE = 9999999;
export const PAGE_SIZE = 12;

export const directorySorts = [
  { value: "relevance", label: "Relevance" },
  { value: "name-asc", label: "Name A–Z" },
  { value: "fee-asc", label: "Fee low to high" },
  { value: "fee-desc", label: "Fee high to low" },
  { value: "rating-desc", label: "Highest rated" },
];

export const departments = [
  { slug: "cardiology", name: "Cardiology", description: "Heart and circulation" },
  { slug: "neurology", name: "Neurology", description: "Brain and nervous system" },
  { slug: "pediatrics", name: "Pediatrics", description: "Care for children and adolescents" },
  { slug: "dermatology", name: "Dermatology", description: "Skin, hair, and nails" },
  { slug: "orthopedics", name: "Orthopedics", description: "Bones, joints, and movement" },
  { slug: "general-medicine", name: "General Medicine", description: "General health and primary care" },
];

function searchText(value) {
  const first = Array.isArray(value) ? value[0] : value;
  return first?.trim().slice(0, MAX_SEARCH_LENGTH) ?? "";
}

function readFee(value) {
  const text = searchText(value);
  if (!/^\d+(?:\.\d{1,2})?$/.test(text)) return null;
  const amount = Number(text);
  return amount <= MAX_FEE ? amount : null;
}

export function readDirectorySearch(params = {}, catalog = departments) {
  const department = catalog.find(({ slug }) => slug === searchText(params.department));
  const sort = directorySorts.find(({ value }) => value === searchText(params.sort));
  const rawPage = searchText(params.page);
  const page = /^[1-9]\d*$/.test(rawPage) ? Number(rawPage) : 1;

  return {
    name: searchText(params.name),
    specialty: searchText(params.specialty),
    city: searchText(params.city),
    department,
    unavailableDepartment: !!searchText(params.department) && !department,
    minFee: readFee(params.minFee),
    maxFee: readFee(params.maxFee),
    sort: sort?.value ?? directorySorts[0].value,
    page: Number.isSafeInteger(page * PAGE_SIZE) ? page : 1,
  };
}

export function directoryPageHref(filters, page) {
  const query = new URLSearchParams();
  for (const key of ["name", "specialty", "city", "minFee", "maxFee", "sort"]) {
    const value = filters[key];
    if (value != null && value !== "" && (key !== "sort" || value !== "relevance")) {
      query.set(key, value);
    }
  }
  if (filters.department) query.set("department", filters.department.slug);
  if (page > 1) query.set("page", page);
  const search = query.toString();
  return search ? `${DIRECTORY_PATH}?${search}` : DIRECTORY_PATH;
}

export function specialistHref(doctorId) {
  return `${DIRECTORY_PATH}/${encodeURIComponent(doctorId)}`;
}
