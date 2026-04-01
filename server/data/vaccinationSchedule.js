// Vaccination schedule for children (0-24 months) based on WHO and Indian guidelines
const vaccineSchedule = [
  // Birth
  {
    id: 'VAC001',
    name: 'BCG',
    fullName: 'Bacillus Calmette-Guérin',
    description: 'Protects against tuberculosis',
    ageInMonths: 0,
    ageLabel: 'At Birth',
    category: 'Birth',
    mandatory: true,
    icon: '💉',
  },
  {
    id: 'VAC002',
    name: 'OPV 0',
    fullName: 'Oral Polio Vaccine (Birth Dose)',
    description: 'Protects against polio',
    ageInMonths: 0,
    ageLabel: 'At Birth',
    category: 'Birth',
    mandatory: true,
    icon: '💧',
  },
  {
    id: 'VAC003',
    name: 'Hepatitis B (Birth Dose)',
    fullName: 'Hepatitis B Vaccine',
    description: 'Protects against Hepatitis B infection',
    ageInMonths: 0,
    ageLabel: 'At Birth',
    category: 'Birth',
    mandatory: true,
    icon: '💉',
  },

  // 6 Weeks
  {
    id: 'VAC004',
    name: 'DTwP 1 / DTaP 1',
    fullName: 'Diphtheria, Tetanus, Pertussis (1st Dose)',
    description: 'Protects against diphtheria, tetanus, and whooping cough',
    ageInMonths: 1.5,
    ageLabel: '6 Weeks',
    category: '6 Weeks',
    mandatory: true,
    icon: '💉',
  },
  {
    id: 'VAC005',
    name: 'IPV 1',
    fullName: 'Inactivated Polio Vaccine (1st Dose)',
    description: 'Protects against polio',
    ageInMonths: 1.5,
    ageLabel: '6 Weeks',
    category: '6 Weeks',
    mandatory: true,
    icon: '💉',
  },
  {
    id: 'VAC006',
    name: 'Hib 1',
    fullName: 'Haemophilus Influenzae Type B (1st Dose)',
    description: 'Protects against Haemophilus influenzae type B',
    ageInMonths: 1.5,
    ageLabel: '6 Weeks',
    category: '6 Weeks',
    mandatory: true,
    icon: '💉',
  },
  {
    id: 'VAC007',
    name: 'Rotavirus 1',
    fullName: 'Rotavirus Vaccine (1st Dose)',
    description: 'Protects against rotavirus infection',
    ageInMonths: 1.5,
    ageLabel: '6 Weeks',
    category: '6 Weeks',
    mandatory: true,
    icon: '💧',
  },
  {
    id: 'VAC008',
    name: 'PCV 1',
    fullName: 'Pneumococcal Conjugate Vaccine (1st Dose)',
    description: 'Protects against pneumococcal disease',
    ageInMonths: 1.5,
    ageLabel: '6 Weeks',
    category: '6 Weeks',
    mandatory: true,
    icon: '💉',
  },

  // 10 Weeks
  {
    id: 'VAC009',
    name: 'DTwP 2 / DTaP 2',
    fullName: 'Diphtheria, Tetanus, Pertussis (2nd Dose)',
    description: 'Protects against diphtheria, tetanus, and whooping cough',
    ageInMonths: 2.5,
    ageLabel: '10 Weeks',
    category: '10 Weeks',
    mandatory: true,
    icon: '💉',
  },
  {
    id: 'VAC010',
    name: 'IPV 2',
    fullName: 'Inactivated Polio Vaccine (2nd Dose)',
    description: 'Protects against polio',
    ageInMonths: 2.5,
    ageLabel: '10 Weeks',
    category: '10 Weeks',
    mandatory: true,
    icon: '💉',
  },
  {
    id: 'VAC011',
    name: 'Hib 2',
    fullName: 'Haemophilus Influenzae Type B (2nd Dose)',
    description: 'Protects against Haemophilus influenzae type B',
    ageInMonths: 2.5,
    ageLabel: '10 Weeks',
    category: '10 Weeks',
    mandatory: true,
    icon: '💉',
  },
  {
    id: 'VAC012',
    name: 'Rotavirus 2',
    fullName: 'Rotavirus Vaccine (2nd Dose)',
    description: 'Protects against rotavirus infection',
    ageInMonths: 2.5,
    ageLabel: '10 Weeks',
    category: '10 Weeks',
    mandatory: true,
    icon: '💧',
  },
  {
    id: 'VAC013',
    name: 'PCV 2',
    fullName: 'Pneumococcal Conjugate Vaccine (2nd Dose)',
    description: 'Protects against pneumococcal disease',
    ageInMonths: 2.5,
    ageLabel: '10 Weeks',
    category: '10 Weeks',
    mandatory: true,
    icon: '💉',
  },

  // 14 Weeks
  {
    id: 'VAC014',
    name: 'DTwP 3 / DTaP 3',
    fullName: 'Diphtheria, Tetanus, Pertussis (3rd Dose)',
    description: 'Protects against diphtheria, tetanus, and whooping cough',
    ageInMonths: 3.5,
    ageLabel: '14 Weeks',
    category: '14 Weeks',
    mandatory: true,
    icon: '💉',
  },
  {
    id: 'VAC015',
    name: 'IPV 3',
    fullName: 'Inactivated Polio Vaccine (3rd Dose)',
    description: 'Protects against polio',
    ageInMonths: 3.5,
    ageLabel: '14 Weeks',
    category: '14 Weeks',
    mandatory: true,
    icon: '💉',
  },
  {
    id: 'VAC016',
    name: 'Hib 3',
    fullName: 'Haemophilus Influenzae Type B (3rd Dose)',
    description: 'Protects against Haemophilus influenzae type B',
    ageInMonths: 3.5,
    ageLabel: '14 Weeks',
    category: '14 Weeks',
    mandatory: true,
    icon: '💉',
  },
  {
    id: 'VAC017',
    name: 'Rotavirus 3',
    fullName: 'Rotavirus Vaccine (3rd Dose)',
    description: 'Protects against rotavirus infection',
    ageInMonths: 3.5,
    ageLabel: '14 Weeks',
    category: '14 Weeks',
    mandatory: true,
    icon: '💧',
  },
  {
    id: 'VAC018',
    name: 'PCV 3',
    fullName: 'Pneumococcal Conjugate Vaccine (3rd Dose)',
    description: 'Protects against pneumococcal disease',
    ageInMonths: 3.5,
    ageLabel: '14 Weeks',
    category: '14 Weeks',
    mandatory: true,
    icon: '💉',
  },

  // 6 Months
  {
    id: 'VAC019',
    name: 'OPV 1',
    fullName: 'Oral Polio Vaccine (1st Dose)',
    description: 'Protects against polio',
    ageInMonths: 6,
    ageLabel: '6 Months',
    category: '6 Months',
    mandatory: true,
    icon: '💧',
  },
  {
    id: 'VAC020',
    name: 'Hepatitis B 1',
    fullName: 'Hepatitis B Vaccine (1st Dose)',
    description: 'Protects against Hepatitis B infection',
    ageInMonths: 6,
    ageLabel: '6 Months',
    category: '6 Months',
    mandatory: true,
    icon: '💉',
  },

  // 9 Months
  {
    id: 'VAC021',
    name: 'OPV 2',
    fullName: 'Oral Polio Vaccine (2nd Dose)',
    description: 'Protects against polio',
    ageInMonths: 9,
    ageLabel: '9 Months',
    category: '9 Months',
    mandatory: true,
    icon: '💧',
  },
  {
    id: 'VAC022',
    name: 'MMR 1',
    fullName: 'Measles, Mumps, Rubella (1st Dose)',
    description: 'Protects against measles, mumps, and rubella',
    ageInMonths: 9,
    ageLabel: '9 Months',
    category: '9 Months',
    mandatory: true,
    icon: '💉',
  },

  // 12 Months
  {
    id: 'VAC023',
    name: 'Hepatitis A 1',
    fullName: 'Hepatitis A Vaccine (1st Dose)',
    description: 'Protects against Hepatitis A infection',
    ageInMonths: 12,
    ageLabel: '12 Months',
    category: '12 Months',
    mandatory: false,
    icon: '💉',
  },

  // 15 Months
  {
    id: 'VAC024',
    name: 'MMR 2',
    fullName: 'Measles, Mumps, Rubella (2nd Dose)',
    description: 'Protects against measles, mumps, and rubella',
    ageInMonths: 15,
    ageLabel: '15 Months',
    category: '15 Months',
    mandatory: true,
    icon: '💉',
  },
  {
    id: 'VAC025',
    name: 'Varicella 1',
    fullName: 'Varicella (Chickenpox) Vaccine (1st Dose)',
    description: 'Protects against chickenpox',
    ageInMonths: 15,
    ageLabel: '15 Months',
    category: '15 Months',
    mandatory: false,
    icon: '💉',
  },
  {
    id: 'VAC026',
    name: 'PCV Booster',
    fullName: 'Pneumococcal Conjugate Vaccine (Booster)',
    description: 'Booster dose for pneumococcal disease',
    ageInMonths: 15,
    ageLabel: '15 Months',
    category: '15 Months',
    mandatory: true,
    icon: '💉',
  },

  // 16-18 Months
  {
    id: 'VAC027',
    name: 'DTwP B1 / DTaP B1',
    fullName: 'Diphtheria, Tetanus, Pertussis (Booster 1)',
    description: 'Booster dose for diphtheria, tetanus, and whooping cough',
    ageInMonths: 18,
    ageLabel: '16-18 Months',
    category: '16-18 Months',
    mandatory: true,
    icon: '💉',
  },
  {
    id: 'VAC028',
    name: 'IPV B1',
    fullName: 'Inactivated Polio Vaccine (Booster 1)',
    description: 'Booster dose for polio',
    ageInMonths: 18,
    ageLabel: '16-18 Months',
    category: '16-18 Months',
    mandatory: true,
    icon: '💉',
  },
  {
    id: 'VAC029',
    name: 'Hib B1',
    fullName: 'Haemophilus Influenzae Type B (Booster 1)',
    description: 'Booster dose for Haemophilus influenzae type B',
    ageInMonths: 18,
    ageLabel: '16-18 Months',
    category: '16-18 Months',
    mandatory: true,
    icon: '💉',
  },
  {
    id: 'VAC030',
    name: 'Hepatitis A 2',
    fullName: 'Hepatitis A Vaccine (2nd Dose)',
    description: 'Second dose for Hepatitis A',
    ageInMonths: 18,
    ageLabel: '16-18 Months',
    category: '16-18 Months',
    mandatory: false,
    icon: '💉',
  },

  // 24 Months (2 Years)
  {
    id: 'VAC031',
    name: 'Typhoid Conjugate',
    fullName: 'Typhoid Conjugate Vaccine',
    description: 'Protects against typhoid fever',
    ageInMonths: 24,
    ageLabel: '24 Months (2 Years)',
    category: '24 Months',
    mandatory: false,
    icon: '💉',
  },
];

// Helper function to get vaccines by age category
const getVaccinesByCategory = (category) => {
  return vaccineSchedule.filter(vaccine => vaccine.category === category);
};

// Helper function to get vaccines for a specific age in months
const getVaccinesByAge = (ageInMonths) => {
  return vaccineSchedule.filter(vaccine => vaccine.ageInMonths === ageInMonths);
};

// Helper function to get all mandatory vaccines
const getMandatoryVaccines = () => {
  return vaccineSchedule.filter(vaccine => vaccine.mandatory);
};

// Helper function to get vaccine schedule for a child based on DOB
const getChildVaccineSchedule = (dateOfBirth) => {
  const birthDate = new Date(dateOfBirth);
  const today = new Date();
  
  return vaccineSchedule.map(vaccine => {
    const dueDate = new Date(birthDate);
    dueDate.setMonth(dueDate.getMonth() + vaccine.ageInMonths);
    
    const isPast = dueDate < today;
    const isUpcoming = dueDate >= today;
    
    return {
      ...vaccine,
      dueDate,
      isPast,
      isUpcoming,
      status: 'Pending', // Default status
    };
  });
};

module.exports = {
  vaccineSchedule,
  getVaccinesByCategory,
  getVaccinesByAge,
  getMandatoryVaccines,
  getChildVaccineSchedule,
};