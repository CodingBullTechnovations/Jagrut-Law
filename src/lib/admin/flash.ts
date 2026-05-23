const STATUS_MESSAGES: Record<string, string> = {
  created: "Record created successfully.",
  updated: "Record updated successfully.",
  deleted: "Record deleted successfully.",
  logged_in: "Signed in successfully.",
  logged_out: "Signed out successfully.",
};

const ERROR_MESSAGES: Record<string, string> = {
  signin_required: "Please sign in to continue.",
  admin_access_required: "Admin access is required.",
  invalid_credentials: "Invalid credentials. Please try again.",
  invalid_input: "Submitted data is invalid.",
  duplicate_value: "A record with that unique value already exists.",
  unexpected: "Something went wrong. Please try again.",
};

export function getStatusMessage(status?: string) {
  if (!status) return undefined;
  return STATUS_MESSAGES[status] ?? status;
}

export function getErrorMessage(error?: string) {
  if (!error) return undefined;
  return ERROR_MESSAGES[error] ?? error;
}
