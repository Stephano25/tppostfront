export type BugStatus = 'new' | 'open' | 'closed';

export interface Student {
  id: number;
  first_name: string;
  last_name: string;
  gender?: string;
  date_of_birth?: Date;
  email?: string;
  country_of_birth?: string;
  bug: BugStatus;
}