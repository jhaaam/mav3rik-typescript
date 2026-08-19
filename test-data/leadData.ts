export interface LeadData {
  firstName: string;
  lastName: string;
  company: string;
  email: string;
  leadSource: string;
  status: string;
}

export function generateLeadData(): LeadData {
  const timestamp = Date.now();

  return {
    firstName: `Lead${timestamp}`,
    lastName: 'Tester',
    company: `Mav3rik${timestamp}`,
    email: `lead${timestamp}@getnada.com`,
    leadSource: 'Web',
    status: 'Unqualified',
  };
}