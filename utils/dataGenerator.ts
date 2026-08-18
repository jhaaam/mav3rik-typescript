export interface SignupData {
  firstName: string;
  lastName: string;
  jobTitle: string;
  company: string;
  email: string;
}

export interface LeadData {
  firstName: string;
  lastName: string;
  company: string;
  email: string;
}

export const signupData: SignupData = {
  firstName: 'Mav3rik',
  lastName: 'Tester',
  jobTitle: 'QA Engineer',
  company: 'Mav3rik QA',
  email: 'your-test-email@getnada.com',
};

export function generateLeadData(): LeadData {
  const timestamp = Date.now();

  return {
    firstName: `Lead${timestamp}`,
    lastName: 'Tester',
    company: `Mav3rik${timestamp}`,
    email: `lead${timestamp}@getnada.com`,
  };
}