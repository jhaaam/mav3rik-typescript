export interface SignupData {
  firstName: string;
  lastName: string;
  jobTitle: string;
  company: string;
  email: string;
}

export function generateSignupData(): SignupData {
  const timestamp = Date.now();

  return {
    firstName: 'Mav3rik',
    lastName: `Tester${timestamp}`,
    jobTitle: 'QA Engineer',
    company: `Mav3rik${timestamp}`,
    email: `mav3rik${timestamp}@getnada.com`
  };
}