export type ApplicationStatus =
  | "Applied"
  | "Under Review"
  | "Interview"
  | "Rejected"
  | "Accepted";

export type JobApplication = {
  id: string;
  jobTitle: string;
  companyName: "SCIP";
  appliedDate: string;
  status: ApplicationStatus;
};
