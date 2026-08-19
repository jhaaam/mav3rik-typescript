import { LeadData } from '../pages/LeadPage';
import {
  generateUniqueValue,
  generateEmail,
  generatePhoneNumber,
} from '../utils/dataGenerator';

export function generateLeadData(): LeadData {
    const timestamp = Date.now();
    
  return {
    firstName: generateUniqueValue('GovTech'),
    lastName: generateUniqueValue('Lead'),
    company: generateUniqueValue('Company'),
    email: generateEmail('lead'),
    phone: generatePhoneNumber(),
    mobile: generatePhoneNumber(),
    title: 'QA Automation Engineer',
    website: 'https://www.govtech.com',
    leadSource: 'Web',
  };
}