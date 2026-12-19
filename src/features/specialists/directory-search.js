export const DIRECTORY_PATH = "/specialists";
export const MAX_SEARCH_LENGTH = 80;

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

export function readDirectorySearch(params) {
  const department = departments.find(({ slug }) => slug === searchText(params.department));

  return {
    specialty: searchText(params.specialty),
    city: searchText(params.city),
    department,
  };
}
