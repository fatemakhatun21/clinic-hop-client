const labels = {
  "not submitted": "Not Submitted",
  pending: "Pending",
  approved: "Approved",
  rejected: "Rejected",
};

export function reviewLabel(status) {
  return Object.hasOwn(labels, status) ? labels[status] : "Status unavailable";
}
