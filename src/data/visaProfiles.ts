import type { VisaSettlementProfile } from './countries';

/**
 * Blog-backed structured visa & settlement profiles for young professionals
 * and long-term relocation (docs/plan-visa-profiles-and-quiz.md Phase 2).
 * Every entry maps 1:1 to a standardized *-visas-for-young-people.md post.
 */
export const VISA_PROFILES: Record<string, VisaSettlementProfile> = {
  "Albania": {
    "blogSlug": "albania-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "available",
        "programLabel": "Unique Permit (Leje Unike)",
        "incomeFloorUsd": 597,
        "countsTowardPr": true
      },
      "unsponsored": {
        "status": "available",
        "programLabel": "Person Fizik / Property (≥50%)",
        "countsTowardPr": true
      },
      "remote": {
        "status": "available",
        "programLabel": "Digital Mobile Worker (Art. 68)",
        "incomeFloorUsd": 382,
        "savingsFloorUsd": 3581,
        "countsTowardPr": true
      },
      "postgradBridge": {
        "status": "limited",
        "programLabel": "Student (Art. 46) → Job-Seeker",
        "postStudyMonths": 9,
        "countsTowardPr": true
      },
      "vocational": {
        "status": "unknown"
      },
      "workingHoliday": {
        "status": "closed"
      }
    },
    "settlement": {
      "prFeasibility": "clear",
      "prYearsStandard": 5,
      "prLanguageCefr": "none",
      "citizenshipYearsStandard": 7,
      "citizenshipLanguageCefr": "unknown",
      "dualCitizenship": "allowed"
    },
    "spouseWorkRights": "conditional",
    "apostilleForVietnam": "accepted",
    "sources": [
      "https://e-visa.al/",
      "https://punetejashtme.gov.al/",
      "https://e-albania.al/",
      "https://mb.gov.al/",
      "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41",
      "https://www.bankofalbania.org/"
    ],
    "verifiedAt": "2026-12-25"
  },
  "Algeria": {
    "blogSlug": "algeria-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "available",
        "programLabel": "Permis de Travail (Law 81-10)",
        "countsTowardPr": true
      },
      "unsponsored": {
        "status": "limited",
        "programLabel": "Investor / Company (Law 22-18)",
        "countsTowardPr": true
      },
      "remote": {
        "status": "closed"
      },
      "postgradBridge": {
        "status": "closed"
      },
      "vocational": {
        "status": "unknown"
      },
      "workingHoliday": {
        "status": "closed"
      }
    },
    "settlement": {
      "prFeasibility": "selective-or-quota",
      "prYearsStandard": 7,
      "prLanguageCefr": "none",
      "citizenshipYearsStandard": 7,
      "citizenshipLanguageCefr": "unknown",
      "dualCitizenship": "allowed"
    },
    "spouseWorkRights": "conditional",
    "apostilleForVietnam": "accepted",
    "sources": [
      "https://www.amb-algerie.vn/",
      "https://www.mfa.gov.dz/",
      "https://www.interieur.gov.dz/",
      "https://aapi.dz/",
      "https://www.joradp.dz/FTP/jo-francais/2008/F2008036.pdf",
      "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41"
    ],
    "verifiedAt": "2026-12-25"
  },
  "Andorra": {
    "blogSlug": "andorra-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "limited",
        "programLabel": "Active Residency (Quota)",
        "countsTowardPr": true
      },
      "unsponsored": {
        "status": "limited",
        "programLabel": "Active Company / Passive",
        "savingsFloorUsd": 53483,
        "countsTowardPr": true
      },
      "remote": {
        "status": "limited",
        "programLabel": "D.3 Digital Nomad",
        "incomeFloorUsd": 5034,
        "countsTowardPr": true
      },
      "postgradBridge": {
        "status": "unknown"
      },
      "vocational": {
        "status": "unknown"
      },
      "workingHoliday": {
        "status": "limited",
        "programLabel": "Youth Mobility"
      }
    },
    "settlement": {
      "prFeasibility": "selective-or-quota",
      "prYearsStandard": 8,
      "prYearsFastTrack": 5,
      "prLanguageCefr": "A1",
      "citizenshipYearsStandard": 20,
      "citizenshipYearsFastTrack": 10,
      "citizenshipLanguageCefr": "unknown",
      "dualCitizenship": "not-allowed"
    },
    "spouseWorkRights": "conditional",
    "apostilleForVietnam": "accepted",
    "sources": [
      "https://www.immigracio.ad/"
    ],
    "verifiedAt": "2026-12-25"
  },
  "Antigua and Barbuda": {
    "blogSlug": "antigua-and-barbuda-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "available",
        "programLabel": "Work Permit",
        "countsTowardPr": true
      },
      "unsponsored": {
        "status": "limited",
        "programLabel": "CIP ($230k+)",
        "countsTowardPr": false
      },
      "remote": {
        "status": "closed",
        "programLabel": "NDR (ended Nov 2025)",
        "countsTowardPr": false
      },
      "postgradBridge": {
        "status": "closed",
        "programLabel": "Student Permit",
        "countsTowardPr": false
      },
      "vocational": {
        "status": "unknown"
      },
      "workingHoliday": {
        "status": "closed"
      }
    },
    "settlement": {
      "prFeasibility": "clear",
      "prYearsStandard": 4,
      "prLanguageCefr": "none",
      "citizenshipYearsStandard": 7,
      "citizenshipLanguageCefr": "unknown",
      "dualCitizenship": "allowed"
    },
    "spouseWorkRights": "conditional",
    "apostilleForVietnam": "accepted",
    "sources": [
      "https://immigration.gov.ag",
      "https://cip.gov.ag",
      "https://antigua-barbuda.com",
      "https://foreignaffairs.gov.ag",
      "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41"
    ],
    "verifiedAt": "2026-12-25"
  },
  "Argentina": {
    "blogSlug": "argentina-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "available",
        "programLabel": "Trabajador Migrante",
        "countsTowardPr": true
      },
      "unsponsored": {
        "status": "available",
        "programLabel": "Rentista (5× SMVM)",
        "incomeFloorUsd": 1228,
        "countsTowardPr": true
      },
      "remote": {
        "status": "limited",
        "programLabel": "Digital Nomad (180+180d)",
        "countsTowardPr": false
      },
      "postgradBridge": {
        "status": "limited",
        "programLabel": "Student TRP (Art. 51 Work)",
        "countsTowardPr": true
      },
      "vocational": {
        "status": "unknown"
      },
      "workingHoliday": {
        "status": "limited",
        "programLabel": "Working Holiday"
      }
    },
    "settlement": {
      "prFeasibility": "clear",
      "prYearsStandard": 3,
      "prLanguageCefr": "none",
      "citizenshipYearsStandard": 2,
      "citizenshipLanguageCefr": "none",
      "dualCitizenship": "allowed"
    },
    "spouseWorkRights": "open",
    "apostilleForVietnam": "accepted",
    "sources": [
      "https://www.argentina.gob.ar/servicio/obtener-una-residencia-temporaria-como-trabajador-migrante",
      "https://www.argentina.gob.ar/servicio/obtener-una-residencia-temporaria-como-rentista",
      "https://www.argentina.gob.ar/servicio/obtener-una-residencia-transitoria-como-nomada-digital",
      "https://www.argentina.gob.ar/servicio/obtener-una-residencia-temporaria-como-estudiante",
      "https://www.argentina.gob.ar/servicio/obtener-una-residencia-permanente",
      "https://www.argentina.gob.ar/servicio/obtener-la-ciudadania-argentina",
      "https://cancilleria.gob.ar/en/service/services/work-holiday-programme"
    ],
    "verifiedAt": "2026-12-25"
  },
  "Armenia": {
    "blogSlug": "armenia-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "available",
        "programLabel": "Work Permit / TRP",
        "countsTowardPr": true
      },
      "unsponsored": {
        "status": "limited",
        "programLabel": "IE / Business TRP",
        "savingsFloorUsd": 2800,
        "countsTowardPr": true
      },
      "remote": {
        "status": "limited",
        "programLabel": "IE (1% IT Tax)",
        "countsTowardPr": true
      },
      "postgradBridge": {
        "status": "closed"
      },
      "vocational": {
        "status": "unknown"
      },
      "workingHoliday": {
        "status": "closed"
      }
    },
    "settlement": {
      "prFeasibility": "clear",
      "prYearsStandard": 3,
      "prLanguageCefr": "none",
      "citizenshipYearsStandard": 3,
      "citizenshipLanguageCefr": "unknown",
      "dualCitizenship": "allowed"
    },
    "spouseWorkRights": "conditional",
    "apostilleForVietnam": "accepted",
    "sources": [
      "https://evisa.mfa.am/",
      "https://www.mfa.am/",
      "https://mcs-permits.am/",
      "https://mcs-citizenship.am/",
      "https://migration-e.gov.am/",
      "https://www.hcch.net/"
    ],
    "verifiedAt": "2026-12-25"
  },
  "Australia": {
    "blogSlug": "australia-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "available",
        "programLabel": "Subclass 482 (Skills in Demand)",
        "incomeFloorUsd": 4286
      },
      "unsponsored": {
        "status": "available",
        "programLabel": "Skilled 189 / 190 / 491",
        "countsTowardPr": true
      },
      "remote": {
        "status": "closed"
      },
      "postgradBridge": {
        "status": "available",
        "programLabel": "Subclass 500 + 485",
        "savingsFloorUsd": 19238,
        "postStudyMonths": 24
      },
      "vocational": {
        "status": "unknown"
      },
      "workingHoliday": {
        "status": "limited",
        "programLabel": "Work & Holiday 462",
        "savingsFloorUsd": 3238
      }
    },
    "settlement": {
      "prFeasibility": "selective-or-quota",
      "prLanguageCefr": "unknown",
      "citizenshipYearsStandard": 4,
      "citizenshipLanguageCefr": "unknown",
      "dualCitizenship": "allowed"
    },
    "spouseWorkRights": "open",
    "apostilleForVietnam": "accepted",
    "sources": [
      "https://immi.homeaffairs.gov.au/"
    ],
    "verifiedAt": "2026-12-25"
  },
  "Austria": {
    "blogSlug": "austria-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "available",
        "programLabel": "Red-White-Red / Blue Card",
        "incomeFloorUsd": 3706,
        "countsTowardPr": true
      },
      "unsponsored": {
        "status": "limited",
        "programLabel": "Job Seeker (70 pts)"
      },
      "remote": {
        "status": "closed"
      },
      "postgradBridge": {
        "status": "available",
        "programLabel": "Study + 12m Job-Seeker",
        "savingsFloorUsd": 16795,
        "postStudyMonths": 12
      },
      "vocational": {
        "status": "unknown"
      },
      "workingHoliday": {
        "status": "limited",
        "programLabel": "Working Holiday"
      }
    },
    "settlement": {
      "prFeasibility": "clear",
      "prYearsStandard": 5,
      "prLanguageCefr": "B1",
      "citizenshipYearsStandard": 10,
      "citizenshipYearsFastTrack": 6,
      "citizenshipLanguageCefr": "unknown",
      "dualCitizenship": "restricted"
    },
    "spouseWorkRights": "open",
    "apostilleForVietnam": "objected",
    "sources": [
      "https://www.migration.gv.at/"
    ],
    "verifiedAt": "2026-12-25"
  },
  "Azerbaijan": {
    "blogSlug": "azerbaijan-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "available",
        "programLabel": "Work Permit + TRP",
        "countsTowardPr": true
      },
      "unsponsored": {
        "status": "limited",
        "programLabel": "Investor / Deposit / Property TRP",
        "savingsFloorUsd": 58824,
        "countsTowardPr": true
      },
      "remote": {
        "status": "closed"
      },
      "postgradBridge": {
        "status": "closed"
      },
      "vocational": {
        "status": "unknown"
      },
      "workingHoliday": {
        "status": "closed"
      }
    },
    "settlement": {
      "prFeasibility": "selective-or-quota",
      "prYearsStandard": 2,
      "prLanguageCefr": "unknown",
      "citizenshipYearsStandard": 5,
      "citizenshipLanguageCefr": "unknown",
      "dualCitizenship": "not-allowed"
    },
    "spouseWorkRights": "conditional",
    "apostilleForVietnam": "accepted",
    "sources": [
      "https://evisa.gov.az/",
      "https://www.migration.gov.az/",
      "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41",
      "https://mfa.gov.az/",
      "https://asan.gov.az/"
    ],
    "verifiedAt": "2026-12-25"
  },
  "Bahamas": {
    "blogSlug": "bahamas-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "limited",
        "programLabel": "Annual Work Permit",
        "countsTowardPr": true
      },
      "unsponsored": {
        "status": "limited",
        "programLabel": "Economic PR ($1M)",
        "countsTowardPr": true
      },
      "remote": {
        "status": "available",
        "programLabel": "BEATS",
        "countsTowardPr": false
      },
      "postgradBridge": {
        "status": "closed",
        "countsTowardPr": false
      },
      "vocational": {
        "status": "unknown"
      },
      "workingHoliday": {
        "status": "closed"
      }
    },
    "settlement": {
      "prFeasibility": "selective-or-quota",
      "prYearsStandard": 20,
      "prYearsFastTrack": 10,
      "prLanguageCefr": "none",
      "citizenshipYearsStandard": 10,
      "citizenshipLanguageCefr": "none",
      "dualCitizenship": "not-allowed"
    },
    "spouseWorkRights": "conditional",
    "apostilleForVietnam": "accepted",
    "sources": [
      "https://www.immigration.gov.bs/",
      "https://www.bahamasbeats.com/",
      "https://www.mofa.gov.bs/",
      "https://www.departmentoflabour.gov.bs/",
      "https://www.centralbankbahamas.com/",
      "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41"
    ],
    "verifiedAt": "2026-12-25"
  },
  "Bahrain": {
    "blogSlug": "bahrain-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "available",
        "programLabel": "LMRA Work Permit",
        "countsTowardPr": true
      },
      "unsponsored": {
        "status": "limited",
        "programLabel": "Golden Residency (10-yr)",
        "incomeFloorUsd": 5319,
        "countsTowardPr": true
      },
      "remote": {
        "status": "closed"
      },
      "postgradBridge": {
        "status": "limited",
        "programLabel": "Student Residence → Employer LMRA",
        "countsTowardPr": false
      },
      "vocational": {
        "status": "unknown"
      },
      "workingHoliday": {
        "status": "closed"
      }
    },
    "settlement": {
      "prFeasibility": "selective-or-quota",
      "prYearsStandard": 5,
      "prLanguageCefr": "none",
      "citizenshipYearsStandard": 25,
      "citizenshipLanguageCefr": "unknown",
      "dualCitizenship": "not-allowed"
    },
    "spouseWorkRights": "conditional",
    "apostilleForVietnam": "accepted",
    "sources": [
      "https://www.evisa.gov.bh/",
      "https://www.lmra.gov.bh/",
      "https://www.goldenresidency.gov.bh/",
      "https://www.npra.gov.bh/",
      "https://www.bahrain.bh/",
      "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41"
    ],
    "verifiedAt": "2026-12-25"
  },
  "Bangladesh": {
    "blogSlug": "bangladesh-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "limited",
        "programLabel": "E-Visa + BIDA Work Permit",
        "countsTowardPr": false
      },
      "unsponsored": {
        "status": "limited",
        "programLabel": "PI Visa (BIDA Investor)",
        "savingsFloorUsd": 75000,
        "countsTowardPr": false
      },
      "remote": {
        "status": "closed"
      },
      "postgradBridge": {
        "status": "closed",
        "countsTowardPr": false
      },
      "vocational": {
        "status": "unknown"
      },
      "workingHoliday": {
        "status": "closed"
      }
    },
    "settlement": {
      "prFeasibility": "selective-or-quota",
      "prLanguageCefr": "none",
      "citizenshipYearsStandard": 5,
      "citizenshipLanguageCefr": "unknown",
      "dualCitizenship": "restricted"
    },
    "spouseWorkRights": "conditional",
    "apostilleForVietnam": "accepted",
    "sources": [
      "https://www.visa.gov.bd/",
      "https://bida.gov.bd/",
      "https://bidaquickserv.org/",
      "https://www.dip.gov.bd/",
      "https://specialbranch.gov.bd/",
      "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41",
      "https://apostille.mygov.bd/",
      "https://www.bb.org.bd/"
    ],
    "verifiedAt": "2026-12-25"
  },
  "Barbados": {
    "blogSlug": "barbados-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "available",
        "programLabel": "Work Permit (Short/Long-term)",
        "countsTowardPr": true
      },
      "unsponsored": {
        "status": "limited",
        "programLabel": "Special Entry Permit (SERP)",
        "countsTowardPr": true
      },
      "remote": {
        "status": "available",
        "programLabel": "Barbados Welcome Stamp",
        "incomeFloorUsd": 4167,
        "countsTowardPr": false
      },
      "postgradBridge": {
        "status": "closed"
      },
      "vocational": {
        "status": "unknown"
      },
      "workingHoliday": {
        "status": "closed"
      }
    },
    "settlement": {
      "prFeasibility": "clear",
      "prYearsStandard": 5,
      "prLanguageCefr": "none",
      "citizenshipYearsStandard": 5,
      "citizenshipLanguageCefr": "none",
      "dualCitizenship": "allowed"
    },
    "spouseWorkRights": "conditional",
    "apostilleForVietnam": "accepted",
    "sources": [
      "https://barbadoswelcomestamp.bb/",
      "https://immigration.gov.bb/",
      "https://www.gov.bb/",
      "https://travelform.gov.bb/",
      "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41",
      "https://www.centralbank.org.bb/"
    ],
    "verifiedAt": "2026-12-25"
  },
  "Belarus": {
    "blogSlug": "belarus-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "available",
        "programLabel": "Special Work Permit / HTP",
        "countsTowardPr": true
      },
      "unsponsored": {
        "status": "limited",
        "programLabel": "Investor PR (15,000 Basic Units)",
        "countsTowardPr": true
      },
      "remote": {
        "status": "closed"
      },
      "postgradBridge": {
        "status": "closed"
      },
      "vocational": {
        "status": "unknown"
      },
      "workingHoliday": {
        "status": "closed"
      }
    },
    "settlement": {
      "prFeasibility": "clear",
      "prYearsStandard": 5,
      "prLanguageCefr": "none",
      "citizenshipYearsStandard": 5,
      "citizenshipLanguageCefr": "unknown",
      "dualCitizenship": "not-allowed"
    },
    "spouseWorkRights": "conditional",
    "apostilleForVietnam": "accepted",
    "sources": [
      "https://mfa.gov.by/",
      "https://mvd.gov.by/",
      "https://pravo.by/",
      "https://government.by/",
      "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41"
    ],
    "verifiedAt": "2026-12-25"
  },
  "Belgium": {
    "blogSlug": "belgium-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "available",
        "programLabel": "Single Permit / Blue Card",
        "incomeFloorUsd": 3488,
        "countsTowardPr": true
      },
      "unsponsored": {
        "status": "limited",
        "programLabel": "Professional Card"
      },
      "remote": {
        "status": "closed"
      },
      "postgradBridge": {
        "status": "available",
        "programLabel": "Search Year (12m)",
        "savingsFloorUsd": 13632,
        "postStudyMonths": 12
      },
      "vocational": {
        "status": "unknown"
      },
      "workingHoliday": {
        "status": "limited",
        "programLabel": "Working Holiday"
      }
    },
    "settlement": {
      "prFeasibility": "clear",
      "prYearsStandard": 5,
      "prLanguageCefr": "none",
      "citizenshipYearsStandard": 5,
      "citizenshipLanguageCefr": "B1",
      "dualCitizenship": "allowed"
    },
    "spouseWorkRights": "open",
    "apostilleForVietnam": "accepted",
    "sources": [
      "https://dofi.ibz.be/",
      "https://www.belgium.be/"
    ],
    "verifiedAt": "2026-12-25"
  },
  "Belize": {
    "blogSlug": "belize-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "available",
        "programLabel": "Temporary Employment Permit",
        "countsTowardPr": true
      },
      "unsponsored": {
        "status": "limited",
        "programLabel": "QRP (40+, Foreign Income)",
        "incomeFloorUsd": 2000,
        "countsTowardPr": false
      },
      "remote": {
        "status": "available",
        "programLabel": "Work Where You Vacation",
        "incomeFloorUsd": 6250,
        "countsTowardPr": false
      },
      "postgradBridge": {
        "status": "closed"
      },
      "vocational": {
        "status": "unknown"
      },
      "workingHoliday": {
        "status": "closed"
      }
    },
    "settlement": {
      "prFeasibility": "clear",
      "prYearsStandard": 1,
      "prLanguageCefr": "none",
      "citizenshipYearsStandard": 5,
      "citizenshipLanguageCefr": "unknown",
      "dualCitizenship": "allowed"
    },
    "spouseWorkRights": "conditional",
    "apostilleForVietnam": "accepted",
    "sources": [
      "https://immigration.gov.bz/",
      "https://www.labour.gov.bz/",
      "https://tep.mlgrd.gov.bz/",
      "https://www.belizetourismboard.org/",
      "https://www.travelbelize.org/",
      "https://mfa.gov.bz/",
      "https://ideclare.gov.bz/",
      "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41"
    ],
    "verifiedAt": "2026-12-25"
  },
  "Bhutan": {
    "blogSlug": "bhutan-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "limited",
        "programLabel": "Work Permit (MoICE / DoI)",
        "countsTowardPr": false
      },
      "unsponsored": {
        "status": "limited",
        "programLabel": "Gelephu Mindfulness City (GMC)",
        "countsTowardPr": false
      },
      "remote": {
        "status": "limited",
        "programLabel": "GMC Mindfulness Digital Nomad Visa",
        "savingsFloorUsd": 10000,
        "countsTowardPr": false
      },
      "postgradBridge": {
        "status": "closed"
      },
      "vocational": {
        "status": "closed"
      },
      "workingHoliday": {
        "status": "closed"
      }
    },
    "settlement": {
      "prFeasibility": "closed",
      "prLanguageCefr": "none",
      "citizenshipYearsStandard": 20,
      "citizenshipLanguageCefr": "unknown",
      "dualCitizenship": "not-allowed"
    },
    "spouseWorkRights": "conditional",
    "apostilleForVietnam": "non-member",
    "sources": [
      "https://bhutan.travel/",
      "https://www.doi.gov.bt/",
      "https://immi.gov.bt/",
      "https://www.mfa.gov.bt/",
      "https://www.blmis.gov.bt/",
      "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41",
      "https://www.refworld.org/legal/legislation/natlegbod/1985/en/13881",
      "https://digitalgmc.com/"
    ],
    "verifiedAt": "2026-12-25"
  },
  "Bolivia": {
    "blogSlug": "bolivia-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "available",
        "programLabel": "Objeto Determinado / Trabajo",
        "countsTowardPr": true
      },
      "unsponsored": {
        "status": "limited",
        "programLabel": "Cuenta Propia / Inversión / Rentista",
        "countsTowardPr": true
      },
      "remote": {
        "status": "closed"
      },
      "postgradBridge": {
        "status": "closed"
      },
      "vocational": {
        "status": "closed"
      },
      "workingHoliday": {
        "status": "closed"
      }
    },
    "settlement": {
      "prFeasibility": "clear",
      "prYearsStandard": 3,
      "prLanguageCefr": "none",
      "citizenshipYearsStandard": 3,
      "citizenshipYearsFastTrack": 2,
      "citizenshipLanguageCefr": "unknown",
      "dualCitizenship": "allowed"
    },
    "spouseWorkRights": "conditional",
    "apostilleForVietnam": "accepted",
    "sources": [
      "https://www.migracion.gob.bo/",
      "https://www.cancilleria.gob.bo/",
      "https://www.mintrabajo.gob.bo/",
      "https://www.gacetaoficialdebolivia.gob.bo/",
      "https://www.hcch.net/"
    ],
    "verifiedAt": "2026-12-25"
  },
  "Bosnia and Herzegovina": {
    "blogSlug": "bosnia-and-herzegovina-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "available",
        "programLabel": "Work Permit + TRP",
        "countsTowardPr": true
      },
      "unsponsored": {
        "status": "limited",
        "programLabel": "d.o.o. / Real Estate",
        "countsTowardPr": true
      },
      "remote": {
        "status": "closed"
      },
      "postgradBridge": {
        "status": "limited",
        "programLabel": "Student TRP (50% PR)",
        "countsTowardPr": true
      },
      "vocational": {
        "status": "unknown"
      },
      "workingHoliday": {
        "status": "closed"
      }
    },
    "settlement": {
      "prFeasibility": "clear",
      "prYearsStandard": 5,
      "prLanguageCefr": "unknown",
      "citizenshipYearsStandard": 8,
      "citizenshipLanguageCefr": "unknown",
      "dualCitizenship": "not-allowed"
    },
    "spouseWorkRights": "conditional",
    "apostilleForVietnam": "accepted",
    "sources": [
      "https://sps.gov.ba/",
      "https://www.mvp.gov.ba/",
      "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41",
      "https://www.cbbh.ba/",
      "https://bihembassy.org/"
    ],
    "verifiedAt": "2026-12-25"
  },
  "Botswana": {
    "blogSlug": "botswana-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "limited",
        "programLabel": "Work & Residence Permit (PBS)",
        "countsTowardPr": true
      },
      "unsponsored": {
        "status": "limited",
        "programLabel": "Investor / Director Permit (PBS)",
        "countsTowardPr": true
      },
      "remote": {
        "status": "closed"
      },
      "postgradBridge": {
        "status": "closed",
        "countsTowardPr": false
      },
      "vocational": {
        "status": "unknown"
      },
      "workingHoliday": {
        "status": "closed"
      }
    },
    "settlement": {
      "prFeasibility": "selective-or-quota",
      "prYearsStandard": 5,
      "prLanguageCefr": "none",
      "citizenshipYearsStandard": 10,
      "citizenshipLanguageCefr": "unknown",
      "dualCitizenship": "restricted"
    },
    "spouseWorkRights": "conditional",
    "apostilleForVietnam": "accepted",
    "sources": [
      "https://evisa.gov.bw/",
      "https://www.gov.bw/",
      "https://www.botswanaembassy.org/",
      "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41",
      "https://citizenshiprightsafrica.org/"
    ],
    "verifiedAt": "2026-12-25"
  },
  "Brazil": {
    "blogSlug": "brazil-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "available",
        "programLabel": "VITEM V (RN 02/2017)",
        "countsTowardPr": true
      },
      "unsponsored": {
        "status": "limited",
        "programLabel": "Startup / Investor (RN 13)",
        "savingsFloorUsd": 26550,
        "countsTowardPr": true
      },
      "remote": {
        "status": "available",
        "programLabel": "VITEM XIV Digital Nomad",
        "incomeFloorUsd": 1500,
        "savingsFloorUsd": 18000,
        "countsTowardPr": false
      },
      "postgradBridge": {
        "status": "limited",
        "programLabel": "VITEM IV + RN 50/2024",
        "countsTowardPr": false
      },
      "vocational": {
        "status": "unknown"
      },
      "workingHoliday": {
        "status": "limited",
        "programLabel": "VITEM VI Working Holiday"
      }
    },
    "settlement": {
      "prFeasibility": "clear",
      "prYearsStandard": 4,
      "prLanguageCefr": "none",
      "citizenshipYearsStandard": 4,
      "citizenshipYearsFastTrack": 1,
      "citizenshipLanguageCefr": "B1",
      "dualCitizenship": "allowed"
    },
    "spouseWorkRights": "open",
    "apostilleForVietnam": "accepted",
    "sources": [
      "https://www.gov.br/mre/pt-br/embaixada-hanoi",
      "https://www.gov.br/mre/pt-br/assuntos/portal-consular/vistos/informacoes-gerais-sobre-vistos-para-estrangeiros-viajarem-ao-brasil",
      "https://www.gov.br/pf/pt-br/assuntos/imigracao/autorizacao-de-residencia",
      "https://www.gov.br/mj/pt-br/assuntos/seus-direitos/migracoes/naturalizacao/o-que-e/naturalizacao-ordinaria",
      "https://portaldeimigracao.mj.gov.br/"
    ],
    "verifiedAt": "2026-12-25"
  },
  "Brunei": {
    "blogSlug": "brunei-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "available",
        "programLabel": "Employment Pass + LPA",
        "countsTowardPr": false
      },
      "unsponsored": {
        "status": "limited",
        "programLabel": "Sdn Bhd (Local Director)",
        "countsTowardPr": false
      },
      "remote": {
        "status": "closed"
      },
      "postgradBridge": {
        "status": "closed"
      },
      "vocational": {
        "status": "unknown"
      },
      "workingHoliday": {
        "status": "closed"
      }
    },
    "settlement": {
      "prFeasibility": "selective-or-quota",
      "prYearsStandard": 15,
      "prLanguageCefr": "none",
      "citizenshipYearsStandard": 20,
      "citizenshipLanguageCefr": "unknown",
      "dualCitizenship": "not-allowed"
    },
    "spouseWorkRights": "conditional",
    "apostilleForVietnam": "accepted",
    "sources": [
      "https://www.immigration.gov.bn/",
      "https://www.mfa.gov.bn/",
      "https://www.labour.gov.bn/",
      "https://www.mofe.gov.bn/",
      "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41",
      "https://taxsummaries.pwc.com/"
    ],
    "verifiedAt": "2026-12-25"
  },
  "Bulgaria": {
    "blogSlug": "bulgaria-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "available",
        "programLabel": "EU Blue Card / ERPR",
        "incomeFloorUsd": 2161,
        "countsTowardPr": true
      },
      "unsponsored": {
        "status": "limited",
        "programLabel": "Startup Visa / Freelance",
        "countsTowardPr": true
      },
      "remote": {
        "status": "available",
        "programLabel": "Digital Nomad Residence",
        "incomeFloorUsd": 2765,
        "countsTowardPr": false
      },
      "postgradBridge": {
        "status": "available",
        "programLabel": "Study + 9m Job-Seeker",
        "postStudyMonths": 9,
        "countsTowardPr": true
      },
      "vocational": {
        "status": "limited",
        "programLabel": "Seasonal Worker Permit",
        "incomeFloorUsd": 664,
        "countsTowardPr": false
      },
      "workingHoliday": {
        "status": "closed"
      }
    },
    "settlement": {
      "prFeasibility": "clear",
      "prYearsStandard": 5,
      "prLanguageCefr": "none",
      "citizenshipYearsStandard": 10,
      "citizenshipLanguageCefr": "A2",
      "dualCitizenship": "restricted"
    },
    "spouseWorkRights": "conditional",
    "apostilleForVietnam": "accepted",
    "sources": [
      "https://www.mfa.bg/en/services-travel/consular-services/travel-bulgaria/visa-bulgaria",
      "https://www.mfa.bg/embassies/vietnam",
      "https://www.mfa.bg/en/news/bulgaria-launches-digital-nomad-visa",
      "https://www.az.government.bg",
      "https://postedworkers.gli.government.bg/en/66/foreigners-in-the-republic-of-bulgaria-act---additional-provisions",
      "https://immigration-portal.ec.europa.eu/bulgaria_en"
    ],
    "verifiedAt": "2026-12-25"
  },
  "Cabo Verde": {
    "blogSlug": "cabo-verde-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "available",
        "programLabel": "Work Residence Permit (DGT)",
        "countsTowardPr": true
      },
      "unsponsored": {
        "status": "available",
        "programLabel": "Green Card (Real Estate)",
        "savingsFloorUsd": 85600,
        "countsTowardPr": true
      },
      "remote": {
        "status": "limited",
        "programLabel": "Remote Working Cabo Verde",
        "savingsFloorUsd": 1605,
        "countsTowardPr": false
      },
      "postgradBridge": {
        "status": "closed"
      },
      "vocational": {
        "status": "unknown"
      },
      "workingHoliday": {
        "status": "closed"
      }
    },
    "settlement": {
      "prFeasibility": "clear",
      "prYearsStandard": 5,
      "prLanguageCefr": "none",
      "citizenshipYearsStandard": 5,
      "citizenshipLanguageCefr": "unknown",
      "dualCitizenship": "allowed"
    },
    "spouseWorkRights": "conditional",
    "apostilleForVietnam": "accepted",
    "sources": [
      "https://www.ease.gov.cv",
      "https://www.remoteworkingcaboverde.gov.cv/",
      "https://www.gov.cv",
      "https://www.embcv-usa.gov.cv",
      "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41",
      "https://www.hcch.net/en/states/authorities/details3/?aid=799"
    ],
    "verifiedAt": "2026-12-25"
  },
  "Cambodia": {
    "blogSlug": "cambodia-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "available",
        "programLabel": "EB Extension + MLVT Work Permit",
        "countsTowardPr": false
      },
      "unsponsored": {
        "status": "limited",
        "programLabel": "EB Self-Employed / CM2H ($100k)",
        "savingsFloorUsd": 100000,
        "countsTowardPr": false
      },
      "remote": {
        "status": "closed"
      },
      "postgradBridge": {
        "status": "closed"
      },
      "vocational": {
        "status": "unknown"
      },
      "workingHoliday": {
        "status": "closed"
      }
    },
    "settlement": {
      "prFeasibility": "closed",
      "prLanguageCefr": "none",
      "citizenshipYearsStandard": 7,
      "citizenshipLanguageCefr": "unknown",
      "dualCitizenship": "allowed"
    },
    "spouseWorkRights": "conditional",
    "apostilleForVietnam": "non-member",
    "sources": [
      "https://immigration.gov.kh/",
      "https://fwcms.mlvt.gov.kh/",
      "https://www.evisa.gov.kh/",
      "https://www.cm2h.com/",
      "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41",
      "https://www.nbc.gov.kh/"
    ],
    "verifiedAt": "2026-12-25"
  },
  "Canada": {
    "blogSlug": "canada-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "available",
        "programLabel": "Work Permit (LMIA / GTS)"
      },
      "unsponsored": {
        "status": "available",
        "programLabel": "Express Entry / PNP",
        "countsTowardPr": true
      },
      "remote": {
        "status": "closed"
      },
      "postgradBridge": {
        "status": "available",
        "programLabel": "Study Permit + PGWP",
        "savingsFloorUsd": 16305
      },
      "vocational": {
        "status": "unknown"
      },
      "workingHoliday": {
        "status": "limited",
        "programLabel": "IEC Working Holiday"
      }
    },
    "settlement": {
      "prFeasibility": "selective-or-quota",
      "prLanguageCefr": "unknown",
      "citizenshipYearsStandard": 3,
      "citizenshipLanguageCefr": "unknown",
      "dualCitizenship": "allowed"
    },
    "spouseWorkRights": "conditional",
    "apostilleForVietnam": "accepted",
    "sources": [
      "https://www.canada.ca/en/services/immigration-citizenship.html"
    ],
    "verifiedAt": "2026-12-25"
  },
  "Chile": {
    "blogSlug": "chile-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "available",
        "programLabel": "Actividades Lícitas Remuneradas",
        "incomeFloorUsd": 547,
        "countsTowardPr": true
      },
      "unsponsored": {
        "status": "limited",
        "programLabel": "Rentista / Start-Up Chile / Investor",
        "countsTowardPr": true
      },
      "remote": {
        "status": "closed"
      },
      "postgradBridge": {
        "status": "limited",
        "programLabel": "Estudiantes (30h Work → Switch)",
        "countsTowardPr": true
      },
      "vocational": {
        "status": "unknown"
      },
      "workingHoliday": {
        "status": "limited",
        "programLabel": "Working Holiday"
      }
    },
    "settlement": {
      "prFeasibility": "clear",
      "prYearsStandard": 2,
      "prLanguageCefr": "none",
      "citizenshipYearsStandard": 5,
      "citizenshipYearsFastTrack": 2,
      "citizenshipLanguageCefr": "none",
      "dualCitizenship": "allowed"
    },
    "spouseWorkRights": "open",
    "apostilleForVietnam": "accepted",
    "sources": [
      "https://serviciomigraciones.cl/residencia-temporal/",
      "https://serviciomigraciones.cl/residencia-temporal/subcategorias-de-residencia-temporal/",
      "https://serviciomigraciones.cl/residencia-temporal/subcategorias/actividades-remuneradas/",
      "https://serviciomigraciones.cl/residencia-temporal/subcategorias/acuerdos-internacionales/",
      "https://www.investchile.gob.cl/",
      "https://startupchile.org/",
      "https://www.chile.gob.cl/"
    ],
    "verifiedAt": "2026-12-25"
  },
  "China": {
    "blogSlug": "china-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "available",
        "programLabel": "Z Visa (Work Permit)"
      },
      "unsponsored": {
        "status": "limited",
        "programLabel": "K Visa (STEM)"
      },
      "remote": {
        "status": "closed"
      },
      "postgradBridge": {
        "status": "unknown"
      },
      "vocational": {
        "status": "unknown"
      },
      "workingHoliday": {
        "status": "closed"
      }
    },
    "settlement": {
      "prFeasibility": "selective-or-quota",
      "prYearsStandard": 4,
      "prLanguageCefr": "unknown",
      "citizenshipLanguageCefr": "unknown",
      "dualCitizenship": "not-allowed"
    },
    "spouseWorkRights": "no-work-or-no-dependents",
    "apostilleForVietnam": "accepted",
    "sources": [
      "https://www.nia.gov.cn/"
    ],
    "verifiedAt": "2026-12-25"
  },
  "Colombia": {
    "blogSlug": "colombia-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "available",
        "programLabel": "Visa M Trabajador",
        "countsTowardPr": true
      },
      "unsponsored": {
        "status": "limited",
        "programLabel": "M Socio / Fomento / V Rentista",
        "savingsFloorUsd": 51497,
        "countsTowardPr": true
      },
      "remote": {
        "status": "limited",
        "programLabel": "Visa V Nómadas Digitales",
        "incomeFloorUsd": 1545,
        "countsTowardPr": false
      },
      "postgradBridge": {
        "status": "limited",
        "programLabel": "Visa V Estudiante",
        "incomeFloorUsd": 5150,
        "countsTowardPr": false
      },
      "vocational": {
        "status": "closed"
      },
      "workingHoliday": {
        "status": "limited",
        "programLabel": "Vacaciones y Trabajo"
      }
    },
    "settlement": {
      "prFeasibility": "clear",
      "prYearsStandard": 5,
      "prYearsFastTrack": 3,
      "prLanguageCefr": "none",
      "citizenshipYearsStandard": 5,
      "citizenshipYearsFastTrack": 2,
      "citizenshipLanguageCefr": "unknown",
      "dualCitizenship": "allowed"
    },
    "spouseWorkRights": "conditional",
    "apostilleForVietnam": "accepted",
    "sources": [
      "https://www.cancilleria.gov.co/tramites_servicios/visa",
      "https://www.cancilleria.gov.co/v/nomadadigital",
      "https://www.cancilleria.gov.co/tramites_servicios/nacionalidad",
      "https://www.migracioncolombia.gov.co/"
    ],
    "verifiedAt": "2026-12-25"
  },
  "Costa Rica": {
    "blogSlug": "costa-rica-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "limited",
        "programLabel": "DGME Work Permit (Law 8764)",
        "countsTowardPr": true
      },
      "unsponsored": {
        "status": "available",
        "programLabel": "Rentista / Inversionista",
        "incomeFloorUsd": 2500,
        "savingsFloorUsd": 150000,
        "countsTowardPr": true
      },
      "remote": {
        "status": "available",
        "programLabel": "Estancia Nómada Digital",
        "incomeFloorUsd": 3000,
        "countsTowardPr": false
      },
      "postgradBridge": {
        "status": "closed"
      },
      "vocational": {
        "status": "unknown"
      },
      "workingHoliday": {
        "status": "limited",
        "programLabel": "Bilateral Youth Mobility"
      }
    },
    "settlement": {
      "prFeasibility": "clear",
      "prYearsStandard": 3,
      "prLanguageCefr": "none",
      "citizenshipYearsStandard": 7,
      "citizenshipLanguageCefr": "unknown",
      "dualCitizenship": "allowed"
    },
    "spouseWorkRights": "no-work-or-no-dependents",
    "apostilleForVietnam": "accepted",
    "sources": [
      "https://migracion.go.cr/",
      "https://migracion.go.cr/visas/",
      "https://www.tse.go.cr/",
      "https://www.mep.go.cr/",
      "https://www.hcch.net/"
    ],
    "verifiedAt": "2026-12-25"
  },
  "Croatia": {
    "blogSlug": "croatia-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "available",
        "programLabel": "EU Blue Card / Work Permit",
        "incomeFloorUsd": 3236,
        "countsTowardPr": true
      },
      "unsponsored": {
        "status": "limited",
        "programLabel": "Self-Employment (d.o.o.)",
        "savingsFloorUsd": 28403,
        "countsTowardPr": true
      },
      "remote": {
        "status": "available",
        "programLabel": "Digital Nomad Stay",
        "incomeFloorUsd": 3876,
        "countsTowardPr": false
      },
      "postgradBridge": {
        "status": "available",
        "programLabel": "Study + 12m Job-Seeker",
        "savingsFloorUsd": 5582,
        "postStudyMonths": 12,
        "countsTowardPr": true
      },
      "vocational": {
        "status": "limited",
        "programLabel": "Shortage Work Permit",
        "incomeFloorUsd": 1124,
        "countsTowardPr": true
      },
      "workingHoliday": {
        "status": "limited",
        "programLabel": "Working Holiday (Not VN)"
      }
    },
    "settlement": {
      "prFeasibility": "clear",
      "prYearsStandard": 5,
      "prLanguageCefr": "B1",
      "citizenshipYearsStandard": 8,
      "citizenshipLanguageCefr": "B1",
      "dualCitizenship": "restricted"
    },
    "spouseWorkRights": "conditional",
    "apostilleForVietnam": "accepted",
    "sources": [
      "https://mup.gov.hr/aliens-281621/281621",
      "https://mup.gov.hr/aliens-281621/stay-and-work/digital-nomads/286833"
    ],
    "verifiedAt": "2026-12-25"
  },
  "Cyprus": {
    "blogSlug": "cyprus-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "available",
        "programLabel": "BCS / EU Blue Card",
        "incomeFloorUsd": 2675,
        "countsTowardPr": true
      },
      "unsponsored": {
        "status": "limited",
        "programLabel": "Startup Visa (150 Cap)",
        "savingsFloorUsd": 10700,
        "countsTowardPr": true
      },
      "remote": {
        "status": "available",
        "programLabel": "Digital Nomad Visa (500 Cap)",
        "incomeFloorUsd": 3745,
        "countsTowardPr": false
      },
      "postgradBridge": {
        "status": "limited",
        "programLabel": "EQF 7+ 12m Job-Seeker",
        "postStudyMonths": 12,
        "countsTowardPr": false
      },
      "vocational": {
        "status": "closed"
      },
      "workingHoliday": {
        "status": "limited",
        "programLabel": "Working Holiday"
      }
    },
    "settlement": {
      "prFeasibility": "clear",
      "prYearsStandard": 5,
      "prLanguageCefr": "A2",
      "citizenshipYearsStandard": 7,
      "citizenshipYearsFastTrack": 3,
      "citizenshipLanguageCefr": "B1",
      "dualCitizenship": "allowed"
    },
    "spouseWorkRights": "conditional",
    "apostilleForVietnam": "accepted",
    "sources": [
      "https://www.mip.gov.cy/",
      "https://www.gov.cy/en/migration/",
      "https://www.businessincyprus.gov.cy/",
      "https://www.moi.gov.cy/"
    ],
    "verifiedAt": "2026-12-25"
  },
  "Czech Republic": {
    "blogSlug": "czech-republic-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "available",
        "programLabel": "Employee / Blue Card",
        "incomeFloorUsd": 977,
        "countsTowardPr": true
      },
      "unsponsored": {
        "status": "available",
        "programLabel": "Živnostenský list (Freelance)",
        "savingsFloorUsd": 6828
      },
      "remote": {
        "status": "closed"
      },
      "postgradBridge": {
        "status": "unknown"
      },
      "vocational": {
        "status": "unknown"
      },
      "workingHoliday": {
        "status": "limited",
        "programLabel": "Working Holiday"
      }
    },
    "settlement": {
      "prFeasibility": "clear",
      "prYearsStandard": 5,
      "prLanguageCefr": "A2",
      "citizenshipYearsStandard": 10,
      "citizenshipLanguageCefr": "B1",
      "dualCitizenship": "allowed"
    },
    "spouseWorkRights": "open",
    "apostilleForVietnam": "objected",
    "sources": [
      "https://mzv.gov.cz/"
    ],
    "verifiedAt": "2026-12-25"
  },
  "Denmark": {
    "blogSlug": "denmark-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "available",
        "programLabel": "Pay Limit / Positive List",
        "incomeFloorUsd": 6593,
        "countsTowardPr": true
      },
      "unsponsored": {
        "status": "limited",
        "programLabel": "Start-up Denmark"
      },
      "remote": {
        "status": "closed"
      },
      "postgradBridge": {
        "status": "unknown"
      },
      "vocational": {
        "status": "unknown"
      },
      "workingHoliday": {
        "status": "limited",
        "programLabel": "Working Holiday"
      }
    },
    "settlement": {
      "prFeasibility": "selective-or-quota",
      "prYearsStandard": 8,
      "prYearsFastTrack": 4,
      "prLanguageCefr": "unknown",
      "citizenshipYearsStandard": 9,
      "citizenshipLanguageCefr": "B2",
      "dualCitizenship": "allowed"
    },
    "spouseWorkRights": "open",
    "apostilleForVietnam": "accepted",
    "sources": [
      "https://www.nyidanmark.dk/en-GB"
    ],
    "verifiedAt": "2026-12-25"
  },
  "Dominica": {
    "blogSlug": "dominica-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "available",
        "programLabel": "Work Permit (Labour Division)",
        "countsTowardPr": true
      },
      "unsponsored": {
        "status": "available",
        "programLabel": "CBI (EDF / Real Estate)",
        "savingsFloorUsd": 200000,
        "countsTowardPr": true
      },
      "remote": {
        "status": "available",
        "programLabel": "Work in Nature (WIN) Visa",
        "incomeFloorUsd": 4167,
        "countsTowardPr": false
      },
      "postgradBridge": {
        "status": "closed",
        "countsTowardPr": false
      },
      "vocational": {
        "status": "unknown"
      },
      "workingHoliday": {
        "status": "closed"
      }
    },
    "settlement": {
      "prFeasibility": "selective-or-quota",
      "prYearsStandard": 5,
      "prLanguageCefr": "unknown",
      "citizenshipYearsStandard": 7,
      "citizenshipLanguageCefr": "unknown",
      "dualCitizenship": "allowed"
    },
    "spouseWorkRights": "conditional",
    "apostilleForVietnam": "accepted",
    "sources": [
      "https://windominica.gov.dm/",
      "https://cbiu.gov.dm/",
      "https://www.dominica.gov.dm/",
      "https://labour.gov.dm/",
      "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41"
    ],
    "verifiedAt": "2026-12-25"
  },
  "Dominican Republic": {
    "blogSlug": "dominican-republic-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "limited",
        "programLabel": "Residencia Temporal Laboral (80/20)",
        "countsTowardPr": true
      },
      "unsponsored": {
        "status": "available",
        "programLabel": "Rentista / Pensionado / Inversionista",
        "incomeFloorUsd": 2000,
        "savingsFloorUsd": 200000,
        "countsTowardPr": true
      },
      "remote": {
        "status": "closed"
      },
      "postgradBridge": {
        "status": "closed"
      },
      "vocational": {
        "status": "unknown"
      },
      "workingHoliday": {
        "status": "closed"
      }
    },
    "settlement": {
      "prFeasibility": "clear",
      "prYearsStandard": 5,
      "prLanguageCefr": "none",
      "citizenshipYearsStandard": 2,
      "citizenshipLanguageCefr": "A2",
      "dualCitizenship": "allowed"
    },
    "spouseWorkRights": "conditional",
    "apostilleForVietnam": "accepted",
    "sources": [
      "https://migracion.gob.do/",
      "https://www.mirex.gob.do/",
      "https://www.gob.do/",
      "https://observicios.gob.do/",
      "https://www.digepres.gob.do/",
      "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41"
    ],
    "verifiedAt": "2026-12-25"
  },
  "Ecuador": {
    "blogSlug": "ecuador-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "available",
        "programLabel": "Residencia Temporal por Trabajo",
        "incomeFloorUsd": 482,
        "countsTowardPr": true
      },
      "unsponsored": {
        "status": "available",
        "programLabel": "Profesional (SENESCYT) / Rentista / Inversionista",
        "incomeFloorUsd": 1446,
        "savingsFloorUsd": 48200,
        "countsTowardPr": true
      },
      "remote": {
        "status": "available",
        "programLabel": "Rentista para Trabajo Remoto",
        "incomeFloorUsd": 1446,
        "countsTowardPr": true
      },
      "postgradBridge": {
        "status": "limited",
        "programLabel": "Student Residency (no job-seeker visa)",
        "countsTowardPr": true
      },
      "vocational": {
        "status": "unknown"
      },
      "workingHoliday": {
        "status": "closed"
      }
    },
    "settlement": {
      "prFeasibility": "clear",
      "prYearsStandard": 2,
      "prLanguageCefr": "none",
      "citizenshipYearsStandard": 5,
      "citizenshipLanguageCefr": "B1",
      "dualCitizenship": "allowed"
    },
    "spouseWorkRights": "open",
    "apostilleForVietnam": "accepted",
    "sources": [
      "https://www.cancilleria.gob.ec/",
      "https://www.gob.ec/",
      "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41",
      "https://www.vietcombank.com.vn/"
    ],
    "verifiedAt": "2026-12-25"
  },
  "Egypt": {
    "blogSlug": "egypt-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "limited",
        "programLabel": "Work Permit (Law 14/2025)",
        "countsTowardPr": false
      },
      "unsponsored": {
        "status": "limited",
        "programLabel": "Property / Deposit Residency",
        "savingsFloorUsd": 50000,
        "countsTowardPr": false
      },
      "remote": {
        "status": "closed"
      },
      "postgradBridge": {
        "status": "closed"
      },
      "vocational": {
        "status": "unknown"
      },
      "workingHoliday": {
        "status": "closed"
      }
    },
    "settlement": {
      "prFeasibility": "closed",
      "prLanguageCefr": "none",
      "citizenshipYearsStandard": 10,
      "citizenshipLanguageCefr": "unknown",
      "dualCitizenship": "allowed"
    },
    "spouseWorkRights": "conditional",
    "apostilleForVietnam": "non-member",
    "sources": [
      "https://visa2egypt.gov.eg/",
      "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41",
      "https://www.egyptcitizenship.gov.eg/",
      "https://www.gafi.gov.eg/",
      "https://www.manpower.gov.eg/",
      "https://www.nafeza.gov.eg/"
    ],
    "verifiedAt": "2026-12-25"
  },
  "El Salvador": {
    "blogSlug": "el-salvador-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "limited",
        "programLabel": "Residencia Temporal Trabajo",
        "countsTowardPr": true
      },
      "unsponsored": {
        "status": "limited",
        "programLabel": "Inversionista / Freedom Visa",
        "countsTowardPr": true
      },
      "remote": {
        "status": "limited",
        "programLabel": "Residencia Rentista",
        "incomeFloorUsd": 1635,
        "countsTowardPr": true
      },
      "postgradBridge": {
        "status": "closed",
        "countsTowardPr": false
      },
      "vocational": {
        "status": "closed",
        "countsTowardPr": false
      },
      "workingHoliday": {
        "status": "closed"
      }
    },
    "settlement": {
      "prFeasibility": "clear",
      "prYearsStandard": 3,
      "prYearsFastTrack": 1,
      "prLanguageCefr": "none",
      "citizenshipYearsStandard": 5,
      "citizenshipYearsFastTrack": 2,
      "citizenshipLanguageCefr": "A2",
      "dualCitizenship": "allowed"
    },
    "spouseWorkRights": "conditional",
    "apostilleForVietnam": "accepted",
    "sources": [
      "https://www.migracion.gob.sv/",
      "https://rree.gob.sv/",
      "https://adoptingelsalvador.gob.sv/",
      "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41",
      "https://www.asamblea.gob.sv/",
      "https://www.imf.org/",
      "https://www.vietcombank.com.vn/"
    ],
    "verifiedAt": "2026-12-25"
  },
  "Estonia": {
    "blogSlug": "estonia-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "available",
        "programLabel": "EU Blue Card / TRP",
        "incomeFloorUsd": 3179,
        "countsTowardPr": true
      },
      "unsponsored": {
        "status": "available",
        "programLabel": "Startup Visa",
        "countsTowardPr": true
      },
      "remote": {
        "status": "available",
        "programLabel": "Digital Nomad Visa",
        "incomeFloorUsd": 4236,
        "countsTowardPr": false
      },
      "postgradBridge": {
        "status": "unknown"
      },
      "vocational": {
        "status": "unknown"
      },
      "workingHoliday": {
        "status": "limited",
        "programLabel": "Working Holiday"
      }
    },
    "settlement": {
      "prFeasibility": "clear",
      "prYearsStandard": 5,
      "prLanguageCefr": "unknown",
      "citizenshipYearsStandard": 8,
      "citizenshipLanguageCefr": "B1",
      "dualCitizenship": "restricted"
    },
    "spouseWorkRights": "conditional",
    "apostilleForVietnam": "accepted",
    "sources": [
      "https://www.politsei.ee/",
      "https://startupestonia.ee/"
    ],
    "verifiedAt": "2026-12-25"
  },
  "Ethiopia": {
    "blogSlug": "ethiopia-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "available",
        "programLabel": "Work Permit (MoLS) + Residence (ICS)",
        "countsTowardPr": false
      },
      "unsponsored": {
        "status": "limited",
        "programLabel": "Investor Visa (EIC)",
        "savingsFloorUsd": 200000,
        "countsTowardPr": false
      },
      "remote": {
        "status": "closed"
      },
      "postgradBridge": {
        "status": "closed",
        "countsTowardPr": false
      },
      "vocational": {
        "status": "unknown"
      },
      "workingHoliday": {
        "status": "closed"
      }
    },
    "settlement": {
      "prFeasibility": "closed",
      "prLanguageCefr": "none",
      "citizenshipYearsStandard": 4,
      "citizenshipLanguageCefr": "unknown",
      "dualCitizenship": "not-allowed"
    },
    "spouseWorkRights": "conditional",
    "apostilleForVietnam": "non-member",
    "sources": [
      "https://www.evisa.gov.et/",
      "https://ics.gov.et/",
      "https://mols.gov.et/",
      "https://www.investethiopia.gov.et/",
      "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41",
      "https://www.nbe.gov.et/"
    ],
    "verifiedAt": "2026-12-25"
  },
  "Fiji": {
    "blogSlug": "fiji-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "available",
        "programLabel": "Work Permit (Short/Long-Term)",
        "countsTowardPr": true
      },
      "unsponsored": {
        "status": "limited",
        "programLabel": "Investor / Assured Income (45+)",
        "savingsFloorUsd": 21645,
        "countsTowardPr": true
      },
      "remote": {
        "status": "closed"
      },
      "postgradBridge": {
        "status": "limited",
        "programLabel": "Student Permit (no PSW)",
        "countsTowardPr": false
      },
      "vocational": {
        "status": "unknown"
      },
      "workingHoliday": {
        "status": "closed"
      }
    },
    "settlement": {
      "prFeasibility": "selective-or-quota",
      "prYearsStandard": 5,
      "prLanguageCefr": "unknown",
      "citizenshipYearsStandard": 5,
      "citizenshipLanguageCefr": "unknown",
      "dualCitizenship": "allowed"
    },
    "spouseWorkRights": "no-work-or-no-dependents",
    "apostilleForVietnam": "accepted",
    "sources": [
      "https://www.immigration.gov.fj",
      "https://www.foreignaffairs.gov.fj",
      "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41",
      "https://www.finance.gov.fj",
      "https://www.parliament.gov.fj"
    ],
    "verifiedAt": "2026-12-25"
  },
  "Finland": {
    "blogSlug": "finland-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "available",
        "programLabel": "Worker / Specialist / Blue Card",
        "incomeFloorUsd": 1711,
        "countsTowardPr": true
      },
      "unsponsored": {
        "status": "limited",
        "programLabel": "Startup / Self-Employed"
      },
      "remote": {
        "status": "closed"
      },
      "postgradBridge": {
        "status": "available",
        "programLabel": "Study + Job-Seeker (24m)",
        "savingsFloorUsd": 10269,
        "postStudyMonths": 24,
        "countsTowardPr": true
      },
      "vocational": {
        "status": "unknown"
      },
      "workingHoliday": {
        "status": "limited",
        "programLabel": "Working Holiday"
      }
    },
    "settlement": {
      "prFeasibility": "clear",
      "prYearsStandard": 6,
      "prYearsFastTrack": 4,
      "prLanguageCefr": "B1",
      "citizenshipYearsStandard": 8,
      "citizenshipYearsFastTrack": 5,
      "citizenshipLanguageCefr": "unknown",
      "dualCitizenship": "allowed"
    },
    "spouseWorkRights": "open",
    "apostilleForVietnam": "unknown",
    "sources": [
      "https://migri.fi/",
      "https://www.studyinfinland.fi/"
    ],
    "verifiedAt": "2026-12-25"
  },
  "France": {
    "blogSlug": "france-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "available",
        "programLabel": "Passeport Talent / Blue Card",
        "incomeFloorUsd": 3528,
        "countsTowardPr": true
      },
      "unsponsored": {
        "status": "limited",
        "programLabel": "Entrepreneur / Libérale"
      },
      "remote": {
        "status": "closed"
      },
      "postgradBridge": {
        "status": "available",
        "programLabel": "Study + RECE"
      },
      "vocational": {
        "status": "unknown"
      },
      "workingHoliday": {
        "status": "limited",
        "programLabel": "Working Holiday"
      }
    },
    "settlement": {
      "prFeasibility": "clear",
      "prYearsStandard": 5,
      "prLanguageCefr": "B1",
      "citizenshipYearsStandard": 5,
      "citizenshipYearsFastTrack": 2,
      "citizenshipLanguageCefr": "B2",
      "dualCitizenship": "allowed"
    },
    "spouseWorkRights": "open",
    "apostilleForVietnam": "accepted",
    "sources": [
      "https://france-visas.gouv.fr/",
      "https://www.service-public.fr/"
    ],
    "verifiedAt": "2026-12-25"
  },
  "Georgia": {
    "blogSlug": "georgia-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "limited",
        "programLabel": "Right to Work + Work RP",
        "countsTowardPr": true
      },
      "unsponsored": {
        "status": "available",
        "programLabel": "IE 1% / Property / Investment",
        "countsTowardPr": true
      },
      "remote": {
        "status": "limited",
        "programLabel": "C5 e-Visa / IT Permit",
        "incomeFloorUsd": 2083
      },
      "postgradBridge": {
        "status": "limited",
        "programLabel": "Study RP (No PSW)",
        "countsTowardPr": false
      },
      "vocational": {
        "status": "unknown"
      },
      "workingHoliday": {
        "status": "closed"
      }
    },
    "settlement": {
      "prFeasibility": "clear",
      "prYearsStandard": 10,
      "prLanguageCefr": "none",
      "citizenshipYearsStandard": 10,
      "citizenshipYearsFastTrack": 5,
      "citizenshipLanguageCefr": "A2",
      "dualCitizenship": "restricted"
    },
    "spouseWorkRights": "conditional",
    "apostilleForVietnam": "accepted",
    "sources": [
      "https://www.geoconsul.gov.ge/",
      "https://www.evisa.gov.ge/",
      "https://labourmigration.moh.gov.ge/",
      "https://www.rs.ge/",
      "https://sda.gov.ge/",
      "https://mfa.gov.ge/",
      "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41"
    ],
    "verifiedAt": "2026-12-25"
  },
  "Germany": {
    "blogSlug": "germany-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "available",
        "programLabel": "EU Blue Card",
        "incomeFloorUsd": 4094,
        "countsTowardPr": true
      },
      "unsponsored": {
        "status": "available",
        "programLabel": "Chancenkarte / Freiberufler",
        "savingsFloorUsd": 14004
      },
      "remote": {
        "status": "closed"
      },
      "postgradBridge": {
        "status": "available",
        "programLabel": "Study + 18m Job-Seeker",
        "savingsFloorUsd": 12733,
        "postStudyMonths": 18
      },
      "vocational": {
        "status": "available",
        "programLabel": "Ausbildung",
        "incomeFloorUsd": 1121,
        "countsTowardPr": true
      },
      "workingHoliday": {
        "status": "limited",
        "programLabel": "Working Holiday"
      }
    },
    "settlement": {
      "prFeasibility": "clear",
      "prYearsStandard": 3,
      "prYearsFastTrack": 1.75,
      "prLanguageCefr": "B1",
      "citizenshipYearsStandard": 5,
      "citizenshipLanguageCefr": "B1",
      "dualCitizenship": "allowed"
    },
    "spouseWorkRights": "open",
    "apostilleForVietnam": "objected",
    "sources": [
      "https://www.make-it-in-germany.com/"
    ],
    "verifiedAt": "2026-12-25"
  },
  "Ghana": {
    "blogSlug": "ghana-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "available",
        "programLabel": "GIS Work & Residence Permit",
        "countsTowardPr": true
      },
      "unsponsored": {
        "status": "limited",
        "programLabel": "GIPA Act 1173 Investor Quota",
        "savingsFloorUsd": 50000,
        "countsTowardPr": true
      },
      "remote": {
        "status": "closed"
      },
      "postgradBridge": {
        "status": "closed"
      },
      "vocational": {
        "status": "unknown"
      },
      "workingHoliday": {
        "status": "closed"
      }
    },
    "settlement": {
      "prFeasibility": "selective-or-quota",
      "prYearsStandard": 5,
      "prLanguageCefr": "none",
      "citizenshipYearsStandard": 5,
      "citizenshipLanguageCefr": "unknown",
      "dualCitizenship": "allowed"
    },
    "spouseWorkRights": "conditional",
    "apostilleForVietnam": "non-member",
    "sources": [
      "https://gis.gov.gh",
      "https://gipc.gov.gh",
      "https://www.mfa.gov.gh",
      "https://www.mint.gov.gh",
      "https://evisa.immigration.gov.gh/",
      "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41"
    ],
    "verifiedAt": "2026-12-25"
  },
  "Greece": {
    "blogSlug": "greece-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "available",
        "programLabel": "EU Blue Card",
        "incomeFloorUsd": 2845,
        "countsTowardPr": true
      },
      "unsponsored": {
        "status": "closed"
      },
      "remote": {
        "status": "available",
        "programLabel": "Digital Nomad Visa",
        "incomeFloorUsd": 3743
      },
      "postgradBridge": {
        "status": "available",
        "programLabel": "1-Year Job-Seeker Permit",
        "postStudyMonths": 12,
        "countsTowardPr": true
      },
      "vocational": {
        "status": "closed"
      },
      "workingHoliday": {
        "status": "limited",
        "programLabel": "Work & Holiday (Not VN)"
      }
    },
    "settlement": {
      "prFeasibility": "clear",
      "prYearsStandard": 5,
      "prLanguageCefr": "unknown",
      "citizenshipYearsStandard": 7,
      "citizenshipLanguageCefr": "B1",
      "dualCitizenship": "allowed"
    },
    "spouseWorkRights": "open",
    "apostilleForVietnam": "accepted",
    "sources": [
      "https://migration.gov.gr/"
    ],
    "verifiedAt": "2026-12-25"
  },
  "Grenada": {
    "blogSlug": "grenada-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "available",
        "programLabel": "Work Permit (Ministry of Labour)",
        "countsTowardPr": true
      },
      "unsponsored": {
        "status": "available",
        "programLabel": "CBI (NTF $235k / Real Estate $270k)"
      },
      "remote": {
        "status": "limited",
        "programLabel": "Remote Employment Act 2021",
        "incomeFloorUsd": 3086,
        "countsTowardPr": false
      },
      "postgradBridge": {
        "status": "closed",
        "countsTowardPr": false
      },
      "vocational": {
        "status": "unknown"
      },
      "workingHoliday": {
        "status": "closed"
      }
    },
    "settlement": {
      "prFeasibility": "clear",
      "prYearsStandard": 2,
      "prLanguageCefr": "none",
      "citizenshipYearsStandard": 7,
      "citizenshipLanguageCefr": "unknown",
      "dualCitizenship": "allowed"
    },
    "spouseWorkRights": "conditional",
    "apostilleForVietnam": "accepted",
    "sources": [
      "https://www.gov.gd/",
      "https://www.mofa.gov.gd/",
      "https://imagrenada.gd/",
      "https://grenadaparliament.gd/",
      "https://www.llca.gov.gd/",
      "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41",
      "https://www.puregrenada.com/"
    ],
    "verifiedAt": "2026-12-25"
  },
  "Guatemala": {
    "blogSlug": "guatemala-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "limited",
        "programLabel": "Trabajador Migrante (90/10 Quota)",
        "countsTowardPr": true
      },
      "unsponsored": {
        "status": "available",
        "programLabel": "Rentista (Direct PR) / Investor",
        "incomeFloorUsd": 1250,
        "savingsFloorUsd": 100000,
        "countsTowardPr": true
      },
      "remote": {
        "status": "limited",
        "programLabel": "Remote Worker (Acuerdo IGM-016-2025)",
        "incomeFloorUsd": 2000,
        "countsTowardPr": true
      },
      "postgradBridge": {
        "status": "closed"
      },
      "vocational": {
        "status": "unknown"
      },
      "workingHoliday": {
        "status": "closed"
      }
    },
    "settlement": {
      "prFeasibility": "clear",
      "prYearsStandard": 5,
      "prLanguageCefr": "none",
      "citizenshipYearsStandard": 5,
      "citizenshipLanguageCefr": "unknown",
      "dualCitizenship": "restricted"
    },
    "spouseWorkRights": "conditional",
    "apostilleForVietnam": "accepted",
    "sources": [
      "https://igm.gob.gt/",
      "https://www.minex.gob.gt/din/26-visas-para-extranjeros",
      "https://www.mintrabajo.gob.gt/",
      "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41",
      "https://agn.gt/"
    ],
    "verifiedAt": "2026-12-25"
  },
  "Honduras": {
    "blogSlug": "honduras-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "limited",
        "programLabel": "Work Permit / Permiso Especial (90/10 Quota)",
        "countsTowardPr": true
      },
      "unsponsored": {
        "status": "available",
        "programLabel": "Rentista / Pensionado / Inversionista",
        "incomeFloorUsd": 2500,
        "savingsFloorUsd": 50000,
        "countsTowardPr": true
      },
      "remote": {
        "status": "closed"
      },
      "postgradBridge": {
        "status": "closed"
      },
      "vocational": {
        "status": "unknown"
      },
      "workingHoliday": {
        "status": "closed"
      }
    },
    "settlement": {
      "prFeasibility": "clear",
      "prYearsStandard": 5,
      "prLanguageCefr": "none",
      "citizenshipYearsStandard": 3,
      "citizenshipLanguageCefr": "unknown",
      "dualCitizenship": "restricted"
    },
    "spouseWorkRights": "conditional",
    "apostilleForVietnam": "accepted",
    "sources": [
      "https://inm.gob.hn/",
      "https://www.sgjd.gob.hn/",
      "https://www.trabajo.gob.hn/",
      "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41"
    ],
    "verifiedAt": "2026-12-25"
  },
  "Hungary": {
    "blogSlug": "hungary-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "available",
        "programLabel": "EU Blue Card",
        "incomeFloorUsd": 2912,
        "countsTowardPr": true
      },
      "unsponsored": {
        "status": "closed"
      },
      "remote": {
        "status": "available",
        "programLabel": "White Card",
        "incomeFloorUsd": 3211,
        "countsTowardPr": false
      },
      "postgradBridge": {
        "status": "unknown"
      },
      "vocational": {
        "status": "limited",
        "programLabel": "Guest Worker (Quota)",
        "countsTowardPr": false
      },
      "workingHoliday": {
        "status": "limited",
        "programLabel": "Working Holiday (Not VN)"
      }
    },
    "settlement": {
      "prFeasibility": "clear",
      "prYearsStandard": 3,
      "prLanguageCefr": "unknown",
      "citizenshipYearsStandard": 8,
      "citizenshipLanguageCefr": "B1",
      "dualCitizenship": "allowed"
    },
    "spouseWorkRights": "open",
    "apostilleForVietnam": "accepted",
    "sources": [
      "https://enterhungary.gov.hu/"
    ],
    "verifiedAt": "2026-12-25"
  },
  "Iceland": {
    "blogSlug": "iceland-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "available",
        "programLabel": "Specialist Work Permit",
        "countsTowardPr": true
      },
      "unsponsored": {
        "status": "closed"
      },
      "remote": {
        "status": "available",
        "programLabel": "Long-Term Remote Visa",
        "countsTowardPr": false
      },
      "postgradBridge": {
        "status": "available",
        "programLabel": "18-Month Job-Seeker Permit",
        "postStudyMonths": 18,
        "countsTowardPr": true
      },
      "vocational": {
        "status": "closed"
      },
      "workingHoliday": {
        "status": "limited",
        "programLabel": "Working Holiday (Not VN)"
      }
    },
    "settlement": {
      "prFeasibility": "clear",
      "prLanguageCefr": "unknown",
      "citizenshipYearsStandard": 7,
      "citizenshipLanguageCefr": "A2",
      "dualCitizenship": "allowed"
    },
    "spouseWorkRights": "open",
    "apostilleForVietnam": "accepted",
    "sources": [
      "https://island.is/en/o/directorate-of-immigration"
    ],
    "verifiedAt": "2026-12-25"
  },
  "India": {
    "blogSlug": "india-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "available",
        "programLabel": "Employment Visa (E)",
        "incomeFloorUsd": 2083,
        "countsTowardPr": false
      },
      "unsponsored": {
        "status": "limited",
        "programLabel": "PRS Investor (FDI)",
        "countsTowardPr": false
      },
      "remote": {
        "status": "closed"
      },
      "postgradBridge": {
        "status": "closed"
      },
      "vocational": {
        "status": "closed"
      },
      "workingHoliday": {
        "status": "closed"
      }
    },
    "settlement": {
      "prFeasibility": "closed",
      "prLanguageCefr": "none",
      "citizenshipYearsStandard": 12,
      "citizenshipYearsFastTrack": 7,
      "citizenshipLanguageCefr": "unknown",
      "dualCitizenship": "not-allowed"
    },
    "spouseWorkRights": "conditional",
    "apostilleForVietnam": "accepted",
    "sources": [
      "https://indianvisaonline.gov.in/evisa/tvoa.html",
      "https://www.indembassyhanoi.gov.in/",
      "https://www.mha.gov.in/",
      "https://indianfrro.gov.in/",
      "https://indiancitizenshiponline.nic.in/",
      "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41",
      "https://www.investindia.gov.in/"
    ],
    "verifiedAt": "2026-12-25"
  },
  "Indonesia": {
    "blogSlug": "indonesia-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "available",
        "programLabel": "Working KITAS (E23 / RPTKA)",
        "countsTowardPr": true
      },
      "unsponsored": {
        "status": "limited",
        "programLabel": "Second Home (E33)",
        "savingsFloorUsd": 130000,
        "countsTowardPr": false
      },
      "remote": {
        "status": "available",
        "programLabel": "Remote Worker (E33G)",
        "incomeFloorUsd": 5000,
        "savingsFloorUsd": 2000,
        "countsTowardPr": false
      },
      "postgradBridge": {
        "status": "closed"
      },
      "vocational": {
        "status": "closed"
      },
      "workingHoliday": {
        "status": "closed"
      }
    },
    "settlement": {
      "prFeasibility": "selective-or-quota",
      "prYearsStandard": 3,
      "prLanguageCefr": "none",
      "citizenshipYearsStandard": 5,
      "citizenshipLanguageCefr": "unknown",
      "dualCitizenship": "not-allowed"
    },
    "spouseWorkRights": "conditional",
    "apostilleForVietnam": "accepted",
    "sources": [
      "https://www.imigrasi.go.id/",
      "https://evisa.imigrasi.go.id/",
      "https://kemlu.go.id/"
    ],
    "verifiedAt": "2026-12-25"
  },
  "Ireland": {
    "blogSlug": "ireland-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "available",
        "programLabel": "CSEP / GEP",
        "incomeFloorUsd": 3636,
        "countsTowardPr": true
      },
      "unsponsored": {
        "status": "closed"
      },
      "remote": {
        "status": "closed"
      },
      "postgradBridge": {
        "status": "available",
        "programLabel": "Stamp 2 → Stamp 1G",
        "savingsFloorUsd": 10716,
        "postStudyMonths": 24,
        "countsTowardPr": false
      },
      "vocational": {
        "status": "closed"
      },
      "workingHoliday": {
        "status": "limited",
        "programLabel": "Working Holiday (Not VN)"
      }
    },
    "settlement": {
      "prFeasibility": "clear",
      "prYearsStandard": 5,
      "prYearsFastTrack": 1.75,
      "prLanguageCefr": "none",
      "citizenshipYearsStandard": 5,
      "citizenshipLanguageCefr": "none",
      "dualCitizenship": "allowed"
    },
    "spouseWorkRights": "open",
    "apostilleForVietnam": "accepted",
    "sources": [
      "https://enterprise.gov.ie/",
      "https://www.irishimmigration.ie/"
    ],
    "verifiedAt": "2026-12-25"
  },
  "Israel": {
    "blogSlug": "israel-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "available",
        "programLabel": "B-1 Foreign Expert / Hi-Tech",
        "incomeFloorUsd": 8200,
        "countsTowardPr": false
      },
      "unsponsored": {
        "status": "limited",
        "programLabel": "Innovation Visa (B-2, 24 mos)",
        "countsTowardPr": false
      },
      "remote": {
        "status": "closed"
      },
      "postgradBridge": {
        "status": "closed"
      },
      "vocational": {
        "status": "closed"
      },
      "workingHoliday": {
        "status": "closed"
      }
    },
    "settlement": {
      "prFeasibility": "closed",
      "prLanguageCefr": "none",
      "citizenshipYearsStandard": 3,
      "citizenshipLanguageCefr": "unknown",
      "dualCitizenship": "not-allowed"
    },
    "spouseWorkRights": "conditional",
    "apostilleForVietnam": "accepted",
    "sources": [
      "https://israel-entry.piba.gov.il/",
      "https://www.gov.il/en/service/request_working_holiday_visa",
      "https://www.gov.il/en/pages/work_permit_for_foreign_experts",
      "https://innovationisrael.org.il/",
      "https://www.gov.il/en/service/application_for_naturalization",
      "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41"
    ],
    "verifiedAt": "2026-12-25"
  },
  "Italy": {
    "blogSlug": "italy-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "available",
        "programLabel": "EU Blue Card / Decreto Flussi",
        "incomeFloorUsd": 3119,
        "countsTowardPr": true
      },
      "unsponsored": {
        "status": "closed"
      },
      "remote": {
        "status": "available",
        "programLabel": "Digital Nomad Visa",
        "incomeFloorUsd": 2229
      },
      "postgradBridge": {
        "status": "available",
        "programLabel": "Study → Work Conversion"
      },
      "vocational": {
        "status": "closed"
      },
      "workingHoliday": {
        "status": "limited",
        "programLabel": "Working Holiday (Not VN)"
      }
    },
    "settlement": {
      "prFeasibility": "clear",
      "prYearsStandard": 5,
      "prLanguageCefr": "A2",
      "citizenshipYearsStandard": 10,
      "citizenshipLanguageCefr": "B1",
      "dualCitizenship": "allowed"
    },
    "spouseWorkRights": "open",
    "apostilleForVietnam": "accepted",
    "sources": [
      "https://vistoperitalia.esteri.it/"
    ],
    "verifiedAt": "2026-12-25"
  },
  "Jamaica": {
    "blogSlug": "jamaica-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "available",
        "programLabel": "Work Permit (MLSS)",
        "countsTowardPr": true
      },
      "unsponsored": {
        "status": "limited",
        "programLabel": "Self-Employed / Investor Permit",
        "countsTowardPr": true
      },
      "remote": {
        "status": "closed"
      },
      "postgradBridge": {
        "status": "closed",
        "countsTowardPr": false
      },
      "vocational": {
        "status": "unknown"
      },
      "workingHoliday": {
        "status": "closed"
      }
    },
    "settlement": {
      "prFeasibility": "clear",
      "prYearsStandard": 5,
      "prLanguageCefr": "none",
      "citizenshipYearsStandard": 5,
      "citizenshipLanguageCefr": "none",
      "dualCitizenship": "allowed"
    },
    "spouseWorkRights": "conditional",
    "apostilleForVietnam": "accepted",
    "sources": [
      "https://www.pica.gov.jm/",
      "https://www.mlss.gov.jm/",
      "https://mfaft.gov.jm/",
      "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41",
      "https://www.boj.org.jm/"
    ],
    "verifiedAt": "2026-12-25"
  },
  "Japan": {
    "blogSlug": "japan-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "available",
        "programLabel": "Gijinkoku / HSP",
        "incomeFloorUsd": 1547,
        "countsTowardPr": true
      },
      "unsponsored": {
        "status": "limited",
        "programLabel": "J-Find (Top-100 Grads)",
        "savingsFloorUsd": 1236
      },
      "remote": {
        "status": "limited",
        "programLabel": "Digital Nomad (6m, Visa-Exempt)",
        "incomeFloorUsd": 5166,
        "countsTowardPr": false
      },
      "postgradBridge": {
        "status": "available",
        "programLabel": "Ryugaku → Gijinkoku",
        "savingsFloorUsd": 9261
      },
      "vocational": {
        "status": "available",
        "programLabel": "Ikusei Shuro → SSW 2",
        "countsTowardPr": true
      },
      "workingHoliday": {
        "status": "limited",
        "programLabel": "Working Holiday (Not VN)"
      }
    },
    "settlement": {
      "prFeasibility": "clear",
      "prYearsStandard": 10,
      "prYearsFastTrack": 1,
      "prLanguageCefr": "none",
      "citizenshipYearsStandard": 5,
      "citizenshipLanguageCefr": "unknown",
      "dualCitizenship": "not-allowed"
    },
    "spouseWorkRights": "conditional",
    "apostilleForVietnam": "accepted",
    "sources": [
      "https://www.isa.go.jp/en/"
    ],
    "verifiedAt": "2026-12-25"
  },
  "Jordan": {
    "blogSlug": "jordan-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "limited",
        "programLabel": "MoL Work Permit",
        "countsTowardPr": false
      },
      "unsponsored": {
        "status": "limited",
        "programLabel": "Real Estate Residency / CBI",
        "countsTowardPr": false
      },
      "remote": {
        "status": "closed"
      },
      "postgradBridge": {
        "status": "limited",
        "programLabel": "Student Residence → Employer MoL",
        "countsTowardPr": false
      },
      "vocational": {
        "status": "unknown"
      },
      "workingHoliday": {
        "status": "closed"
      }
    },
    "settlement": {
      "prFeasibility": "closed",
      "prLanguageCefr": "none",
      "citizenshipYearsStandard": 4,
      "citizenshipLanguageCefr": "unknown",
      "dualCitizenship": "restricted"
    },
    "spouseWorkRights": "conditional",
    "apostilleForVietnam": "non-member",
    "sources": [
      "https://eservices.moi.gov.jo/",
      "https://www.moi.gov.jo/",
      "https://www.mol.gov.jo/",
      "https://www.invest.jo/",
      "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41"
    ],
    "verifiedAt": "2026-12-25"
  },
  "Kazakhstan": {
    "blogSlug": "kazakhstan-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "available",
        "programLabel": "C3 Work Visa (Quota / AIFC / Astana Hub)",
        "countsTowardPr": true
      },
      "unsponsored": {
        "status": "available",
        "programLabel": "B9-1 Astana Hub IT / B9 Scarce Skill / A6 Investor",
        "countsTowardPr": true
      },
      "remote": {
        "status": "available",
        "programLabel": "Neo Nomad Visa (B12-1)",
        "incomeFloorUsd": 3000,
        "countsTowardPr": false
      },
      "postgradBridge": {
        "status": "limited",
        "programLabel": "C9 Student → Employer C3 Switch",
        "countsTowardPr": false
      },
      "vocational": {
        "status": "unknown"
      },
      "workingHoliday": {
        "status": "closed"
      }
    },
    "settlement": {
      "prFeasibility": "clear",
      "prYearsStandard": 5,
      "prLanguageCefr": "none",
      "citizenshipYearsStandard": 5,
      "citizenshipYearsFastTrack": 3,
      "citizenshipLanguageCefr": "unknown",
      "dualCitizenship": "not-allowed"
    },
    "spouseWorkRights": "conditional",
    "apostilleForVietnam": "accepted",
    "sources": [
      "https://egov.kz/",
      "https://www.gov.kz/",
      "https://vmp.gov.kz/",
      "https://invest.gov.kz/",
      "https://astanahub.com/",
      "https://aifc.kz/",
      "https://oq.gov.kz/",
      "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41"
    ],
    "verifiedAt": "2026-12-25"
  },
  "Kenya": {
    "blogSlug": "kenya-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "available",
        "programLabel": "Class D Employment Permit",
        "countsTowardPr": true
      },
      "unsponsored": {
        "status": "available",
        "programLabel": "Class G Investor / Class K (35+)",
        "incomeFloorUsd": 2000,
        "savingsFloorUsd": 100000,
        "countsTowardPr": true
      },
      "remote": {
        "status": "available",
        "programLabel": "Class N Digital Nomad Permit",
        "incomeFloorUsd": 4583,
        "countsTowardPr": false
      },
      "postgradBridge": {
        "status": "limited",
        "programLabel": "Student Pass (No Job-Seeker)",
        "countsTowardPr": false
      },
      "vocational": {
        "status": "unknown"
      },
      "workingHoliday": {
        "status": "closed"
      }
    },
    "settlement": {
      "prFeasibility": "selective-or-quota",
      "prYearsStandard": 7,
      "prYearsFastTrack": 3,
      "prLanguageCefr": "none",
      "citizenshipYearsStandard": 7,
      "citizenshipLanguageCefr": "unknown",
      "dualCitizenship": "allowed"
    },
    "spouseWorkRights": "no-work-or-no-dependents",
    "apostilleForVietnam": "non-member",
    "sources": [
      "https://www.etakenya.go.ke/",
      "https://immigration.go.ke/",
      "https://fns.immigration.go.ke/",
      "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41"
    ],
    "verifiedAt": "2026-12-25"
  },
  "Kuwait": {
    "blogSlug": "kuwait-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "available",
        "programLabel": "Article 18 Work Visa (Iqama)",
        "countsTowardPr": false
      },
      "unsponsored": {
        "status": "limited",
        "programLabel": "Article 24 Self-Sponsor / Investor",
        "countsTowardPr": false
      },
      "remote": {
        "status": "closed"
      },
      "postgradBridge": {
        "status": "closed"
      },
      "vocational": {
        "status": "unknown"
      },
      "workingHoliday": {
        "status": "closed"
      }
    },
    "settlement": {
      "prFeasibility": "closed",
      "prLanguageCefr": "unknown",
      "citizenshipYearsStandard": 20,
      "citizenshipLanguageCefr": "unknown",
      "dualCitizenship": "not-allowed"
    },
    "spouseWorkRights": "conditional",
    "apostilleForVietnam": "non-member",
    "sources": [
      "https://www.e.gov.kw",
      "https://www.moi.gov.kw",
      "https://evisa.moi.gov.kw",
      "https://www.manpower.gov.kw",
      "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41",
      "https://www.da.gov.kw"
    ],
    "verifiedAt": "2026-12-25"
  },
  "Kyrgyzstan": {
    "blogSlug": "kyrgyzstan-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "available",
        "programLabel": "Single/Uniform Permit (ex-W1/W2)",
        "countsTowardPr": true
      },
      "unsponsored": {
        "status": "limited",
        "programLabel": "Investment Visa Type I (10M KGS)",
        "savingsFloorUsd": 114350,
        "countsTowardPr": true
      },
      "remote": {
        "status": "closed"
      },
      "postgradBridge": {
        "status": "closed"
      },
      "vocational": {
        "status": "unknown"
      },
      "workingHoliday": {
        "status": "closed"
      }
    },
    "settlement": {
      "prFeasibility": "selective-or-quota",
      "prYearsStandard": 5,
      "prLanguageCefr": "none",
      "citizenshipYearsStandard": 5,
      "citizenshipYearsFastTrack": 3,
      "citizenshipLanguageCefr": "A2",
      "dualCitizenship": "not-allowed"
    },
    "spouseWorkRights": "conditional",
    "apostilleForVietnam": "accepted",
    "sources": [
      "https://evisa.e-gov.kg/",
      "https://mfa.gov.kg/",
      "https://dnomad.e-gov.kg/",
      "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41",
      "https://www.nbkr.kg/"
    ],
    "verifiedAt": "2026-12-25"
  },
  "Laos": {
    "blogSlug": "laos-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "available",
        "programLabel": "LA-B2 + MoLSW Work Permit",
        "countsTowardPr": false
      },
      "unsponsored": {
        "status": "limited",
        "programLabel": "NI-B2 / IB-B2 Investor Visa",
        "countsTowardPr": false
      },
      "remote": {
        "status": "closed"
      },
      "postgradBridge": {
        "status": "closed"
      },
      "vocational": {
        "status": "unknown"
      },
      "workingHoliday": {
        "status": "closed"
      }
    },
    "settlement": {
      "prFeasibility": "selective-or-quota",
      "prYearsStandard": 10,
      "prLanguageCefr": "unknown",
      "citizenshipYearsStandard": 10,
      "citizenshipLanguageCefr": "unknown",
      "dualCitizenship": "not-allowed"
    },
    "spouseWorkRights": "conditional",
    "apostilleForVietnam": "non-member",
    "sources": [
      "https://laoevisa.gov.la/",
      "https://immigration.gov.la/",
      "https://www.molsw.gov.la/",
      "https://investlaos.gov.la/",
      "https://laotradeportal.gov.la/",
      "https://www.bol.gov.la/",
      "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41"
    ],
    "verifiedAt": "2026-12-25"
  },
  "Latvia": {
    "blogSlug": "latvia-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "available",
        "programLabel": "EU Blue Card",
        "incomeFloorUsd": 2912,
        "countsTowardPr": true
      },
      "unsponsored": {
        "status": "closed"
      },
      "remote": {
        "status": "limited",
        "programLabel": "Digital Nomad Visa (OECD)",
        "incomeFloorUsd": 4853,
        "countsTowardPr": false
      },
      "postgradBridge": {
        "status": "unknown"
      },
      "vocational": {
        "status": "closed"
      },
      "workingHoliday": {
        "status": "limited",
        "programLabel": "Working Holiday (Not VN)"
      }
    },
    "settlement": {
      "prFeasibility": "clear",
      "prYearsStandard": 5,
      "prLanguageCefr": "A2",
      "citizenshipYearsStandard": 10,
      "citizenshipLanguageCefr": "unknown",
      "dualCitizenship": "not-allowed"
    },
    "spouseWorkRights": "open",
    "apostilleForVietnam": "accepted",
    "sources": [
      "https://www.pmlp.gov.lv/"
    ],
    "verifiedAt": "2026-12-25"
  },
  "Lebanon": {
    "blogSlug": "lebanon-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "available",
        "programLabel": "MoL Work Permit + Annual Residence",
        "countsTowardPr": false
      },
      "unsponsored": {
        "status": "limited",
        "programLabel": "Investor / Independent Means",
        "countsTowardPr": false
      },
      "remote": {
        "status": "closed"
      },
      "postgradBridge": {
        "status": "closed"
      },
      "vocational": {
        "status": "unknown"
      },
      "workingHoliday": {
        "status": "closed"
      }
    },
    "settlement": {
      "prFeasibility": "closed",
      "prLanguageCefr": "none",
      "citizenshipYearsStandard": 5,
      "citizenshipLanguageCefr": "unknown",
      "dualCitizenship": "allowed"
    },
    "spouseWorkRights": "conditional",
    "apostilleForVietnam": "non-member",
    "sources": [
      "https://www.general-security.gov.lb/en/",
      "https://www.labor.gov.lb/",
      "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41",
      "https://www.refworld.org/legal/legislation/natlegbod/1925/en/18418"
    ],
    "verifiedAt": "2026-12-25"
  },
  "Liechtenstein": {
    "blogSlug": "liechtenstein-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "limited",
        "programLabel": "Permit B (Quota / AuG)",
        "countsTowardPr": true
      },
      "unsponsored": {
        "status": "closed"
      },
      "remote": {
        "status": "closed"
      },
      "postgradBridge": {
        "status": "limited",
        "programLabel": "Student Permit L (No PSW)",
        "countsTowardPr": false
      },
      "vocational": {
        "status": "unknown"
      },
      "workingHoliday": {
        "status": "closed"
      }
    },
    "settlement": {
      "prFeasibility": "selective-or-quota",
      "prYearsStandard": 5,
      "prLanguageCefr": "A2",
      "citizenshipYearsStandard": 30,
      "citizenshipYearsFastTrack": 10,
      "citizenshipLanguageCefr": "B1",
      "dualCitizenship": "not-allowed"
    },
    "spouseWorkRights": "conditional",
    "apostilleForVietnam": "accepted",
    "sources": [
      "https://www.llv.li/",
      "https://www.gesetze.li/",
      "https://www.integration.li/",
      "https://www.uni.li/",
      "https://www.hcch.net/"
    ],
    "verifiedAt": "2026-12-25"
  },
  "Lithuania": {
    "blogSlug": "lithuania-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "available",
        "programLabel": "EU Blue Card / Work TRP",
        "incomeFloorUsd": 3096,
        "countsTowardPr": true
      },
      "unsponsored": {
        "status": "available",
        "programLabel": "Startup Visa",
        "savingsFloorUsd": 14805,
        "countsTowardPr": true
      },
      "remote": {
        "status": "closed"
      },
      "postgradBridge": {
        "status": "available",
        "programLabel": "Study + 12m Job-Seeker",
        "savingsFloorUsd": 7402,
        "postStudyMonths": 12,
        "countsTowardPr": true
      },
      "vocational": {
        "status": "closed"
      },
      "workingHoliday": {
        "status": "limited",
        "programLabel": "Working Holiday (Not VN)"
      }
    },
    "settlement": {
      "prFeasibility": "clear",
      "prYearsStandard": 5,
      "prLanguageCefr": "A2",
      "citizenshipYearsStandard": 10,
      "citizenshipLanguageCefr": "A2",
      "dualCitizenship": "restricted"
    },
    "spouseWorkRights": "open",
    "apostilleForVietnam": "accepted",
    "sources": [
      "https://www.migracija.lt/",
      "https://startupvisalithuania.com/"
    ],
    "verifiedAt": "2026-12-25"
  },
  "Luxembourg": {
    "blogSlug": "luxembourg-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "available",
        "programLabel": "Salaried / EU Blue Card",
        "incomeFloorUsd": 2965,
        "countsTowardPr": true
      },
      "unsponsored": {
        "status": "limited",
        "programLabel": "Self-Employed Permit",
        "countsTowardPr": true
      },
      "remote": {
        "status": "closed"
      },
      "postgradBridge": {
        "status": "available",
        "programLabel": "Study + 12m Job-Seeker",
        "savingsFloorUsd": 19973,
        "postStudyMonths": 12
      },
      "vocational": {
        "status": "unknown"
      },
      "workingHoliday": {
        "status": "limited",
        "programLabel": "Working Holiday (Not VN)"
      }
    },
    "settlement": {
      "prFeasibility": "clear",
      "prYearsStandard": 5,
      "prLanguageCefr": "none",
      "citizenshipYearsStandard": 5,
      "citizenshipLanguageCefr": "B1",
      "dualCitizenship": "allowed"
    },
    "spouseWorkRights": "open",
    "apostilleForVietnam": "accepted",
    "sources": [
      "https://guichet.public.lu/",
      "https://mae.gouvernement.lu/"
    ],
    "verifiedAt": "2026-12-25"
  },
  "Madagascar": {
    "blogSlug": "madagascar-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "available",
        "programLabel": "Transformable + Work Permit",
        "countsTowardPr": true
      },
      "unsponsored": {
        "status": "limited",
        "programLabel": "EDBM Investor Visa",
        "countsTowardPr": true
      },
      "remote": {
        "status": "closed"
      },
      "postgradBridge": {
        "status": "closed"
      },
      "vocational": {
        "status": "unknown"
      },
      "workingHoliday": {
        "status": "closed"
      }
    },
    "settlement": {
      "prFeasibility": "selective-or-quota",
      "prYearsStandard": 5,
      "prLanguageCefr": "none",
      "citizenshipYearsStandard": 5,
      "citizenshipLanguageCefr": "unknown",
      "dualCitizenship": "restricted"
    },
    "spouseWorkRights": "conditional",
    "apostilleForVietnam": "non-member",
    "sources": [
      "https://evisamada-mg.com/",
      "https://edbm.mg/",
      "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41",
      "https://citizenshiprightsafrica.org/"
    ],
    "verifiedAt": "2026-12-25"
  },
  "Malaysia": {
    "blogSlug": "malaysia-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "available",
        "programLabel": "Employment Pass (EP)",
        "incomeFloorUsd": 1198,
        "countsTowardPr": false
      },
      "unsponsored": {
        "status": "closed"
      },
      "remote": {
        "status": "available",
        "programLabel": "DE Rantau Nomad Pass",
        "incomeFloorUsd": 2000,
        "countsTowardPr": false
      },
      "postgradBridge": {
        "status": "unknown"
      },
      "vocational": {
        "status": "closed"
      },
      "workingHoliday": {
        "status": "closed"
      }
    },
    "settlement": {
      "prFeasibility": "selective-or-quota",
      "prLanguageCefr": "unknown",
      "citizenshipYearsStandard": 10,
      "citizenshipLanguageCefr": "unknown",
      "dualCitizenship": "not-allowed"
    },
    "spouseWorkRights": "conditional",
    "apostilleForVietnam": "non-member",
    "sources": [
      "https://www.imi.gov.my/",
      "https://mdec.my/"
    ],
    "verifiedAt": "2026-12-25"
  },
  "Maldives": {
    "blogSlug": "maldives-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "limited",
        "programLabel": "Work Visa (Xpat Online System)",
        "countsTowardPr": false
      },
      "unsponsored": {
        "status": "limited",
        "programLabel": "Business Visa / Corporate Resident Visa",
        "countsTowardPr": false
      },
      "remote": {
        "status": "closed"
      },
      "postgradBridge": {
        "status": "closed"
      },
      "vocational": {
        "status": "unknown"
      },
      "workingHoliday": {
        "status": "closed"
      }
    },
    "settlement": {
      "prFeasibility": "closed",
      "prLanguageCefr": "none",
      "citizenshipYearsStandard": 12,
      "citizenshipLanguageCefr": "unknown",
      "dualCitizenship": "not-allowed"
    },
    "spouseWorkRights": "conditional",
    "apostilleForVietnam": "non-member",
    "sources": [
      "https://www.immigration.gov.mv/",
      "https://imuga.immigration.gov.mv/",
      "https://xpat.egov.mv/",
      "https://one.gov.mv/",
      "https://www.mira.gov.mv/",
      "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41"
    ],
    "verifiedAt": "2026-12-25"
  },
  "Malta": {
    "blogSlug": "malta-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "available",
        "programLabel": "Single Permit / SEI / KEI / Blue Card",
        "incomeFloorUsd": 2675,
        "countsTowardPr": true
      },
      "unsponsored": {
        "status": "limited",
        "programLabel": "Startup Residence Programme",
        "savingsFloorUsd": 26750,
        "countsTowardPr": true
      },
      "remote": {
        "status": "available",
        "programLabel": "Nomad Residence Permit",
        "incomeFloorUsd": 3745,
        "countsTowardPr": false
      },
      "postgradBridge": {
        "status": "available",
        "programLabel": "Study + 9m Job-Seeker",
        "savingsFloorUsd": 9630,
        "postStudyMonths": 9,
        "countsTowardPr": false
      },
      "vocational": {
        "status": "closed"
      },
      "workingHoliday": {
        "status": "limited",
        "programLabel": "Working Holiday (Not VN)"
      }
    },
    "settlement": {
      "prFeasibility": "clear",
      "prYearsStandard": 5,
      "prLanguageCefr": "A2",
      "citizenshipYearsStandard": 5,
      "citizenshipLanguageCefr": "none",
      "dualCitizenship": "allowed"
    },
    "spouseWorkRights": "conditional",
    "apostilleForVietnam": "accepted",
    "sources": [
      "https://identita.gov.mt/",
      "https://residencymalta.gov.mt/",
      "https://komunita.gov.mt/"
    ],
    "verifiedAt": "2026-12-25"
  },
  "Mauritius": {
    "blogSlug": "mauritius-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "available",
        "programLabel": "Occupation Permit (Professional)",
        "incomeFloorUsd": 1069,
        "countsTowardPr": true
      },
      "unsponsored": {
        "status": "available",
        "programLabel": "Self-Employed / Investor OP",
        "savingsFloorUsd": 50000,
        "countsTowardPr": true
      },
      "remote": {
        "status": "available",
        "programLabel": "Premium Travel Visa",
        "incomeFloorUsd": 1500,
        "countsTowardPr": false
      },
      "postgradBridge": {
        "status": "available",
        "programLabel": "Young Professional OP (YPOP)",
        "postStudyMonths": 36,
        "incomeFloorUsd": 535,
        "countsTowardPr": true
      },
      "vocational": {
        "status": "unknown"
      },
      "workingHoliday": {
        "status": "closed"
      }
    },
    "settlement": {
      "prFeasibility": "clear",
      "prYearsStandard": 5,
      "prLanguageCefr": "none",
      "citizenshipYearsStandard": 7,
      "citizenshipLanguageCefr": "unknown",
      "dualCitizenship": "allowed"
    },
    "spouseWorkRights": "conditional",
    "apostilleForVietnam": "accepted",
    "sources": [
      "https://www.edbmauritius.org/",
      "https://passport.govmu.org/",
      "https://workpermit.mu/",
      "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41",
      "https://www.bom.mu/",
      "https://www.mra.mu/"
    ],
    "verifiedAt": "2026-12-25"
  },
  "Mexico": {
    "blogSlug": "mexico-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "available",
        "programLabel": "Residente Temporal (NUT)",
        "countsTowardPr": true
      },
      "unsponsored": {
        "status": "limited",
        "programLabel": "Residente Temporal (Savings)",
        "savingsFloorUsd": 67692,
        "countsTowardPr": true
      },
      "remote": {
        "status": "available",
        "programLabel": "Residente Temporal (Income)",
        "incomeFloorUsd": 4017,
        "savingsFloorUsd": 67692,
        "countsTowardPr": true
      },
      "postgradBridge": {
        "status": "limited",
        "programLabel": "Estudiante → Work Switch",
        "savingsFloorUsd": 13527,
        "countsTowardPr": false
      },
      "vocational": {
        "status": "closed"
      },
      "workingHoliday": {
        "status": "limited",
        "programLabel": "Vacaciones y Trabajo"
      }
    },
    "settlement": {
      "prFeasibility": "clear",
      "prYearsStandard": 4,
      "prLanguageCefr": "none",
      "citizenshipYearsStandard": 5,
      "citizenshipYearsFastTrack": 2,
      "citizenshipLanguageCefr": "A2",
      "dualCitizenship": "not-allowed"
    },
    "spouseWorkRights": "conditional",
    "apostilleForVietnam": "accepted",
    "sources": [
      "https://www.gob.mx/inm",
      "https://www.gob.mx/sre",
      "https://embamex.sre.gob.mx/vietnam"
    ],
    "verifiedAt": "2026-12-25"
  },
  "Moldova": {
    "blogSlug": "moldova-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "available",
        "programLabel": "Type D/AM + Work TRP (IGM)",
        "incomeFloorUsd": 335,
        "countsTowardPr": true
      },
      "unsponsored": {
        "status": "available",
        "programLabel": "MITP IT Park / Investor SRL",
        "savingsFloorUsd": 27796,
        "countsTowardPr": true
      },
      "remote": {
        "status": "available",
        "programLabel": "Digital Nomad TRP (Art. 37²)",
        "incomeFloorUsd": 2780,
        "countsTowardPr": false
      },
      "postgradBridge": {
        "status": "closed",
        "countsTowardPr": false
      },
      "vocational": {
        "status": "unknown"
      },
      "workingHoliday": {
        "status": "closed"
      }
    },
    "settlement": {
      "prFeasibility": "clear",
      "prYearsStandard": 5,
      "prYearsFastTrack": 3,
      "prLanguageCefr": "B1",
      "citizenshipYearsStandard": 10,
      "citizenshipYearsFastTrack": 3,
      "citizenshipLanguageCefr": "B2",
      "dualCitizenship": "allowed"
    },
    "spouseWorkRights": "open",
    "apostilleForVietnam": "accepted",
    "sources": [
      "https://igm.gov.md/",
      "https://evisa.gov.md/",
      "https://www.mfa.gov.md/",
      "https://www.legis.md/",
      "https://mitp.md/",
      "https://invest.gov.md/",
      "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41",
      "https://www.bnm.md/"
    ],
    "verifiedAt": "2026-12-25"
  },
  "Monaco": {
    "blogSlug": "monaco-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "limited",
        "programLabel": "Permis de Travail + Carte de Séjour",
        "countsTowardPr": true
      },
      "unsponsored": {
        "status": "limited",
        "programLabel": "Independent Means (€500k+ Deposit)",
        "countsTowardPr": true
      },
      "remote": {
        "status": "closed"
      },
      "postgradBridge": {
        "status": "limited",
        "programLabel": "Student Card (No Job-Seeker Visa)",
        "countsTowardPr": false
      },
      "vocational": {
        "status": "unknown"
      },
      "workingHoliday": {
        "status": "closed"
      }
    },
    "settlement": {
      "prFeasibility": "clear",
      "prYearsStandard": 10,
      "prLanguageCefr": "none",
      "citizenshipYearsStandard": 10,
      "citizenshipLanguageCefr": "unknown",
      "dualCitizenship": "not-allowed"
    },
    "spouseWorkRights": "conditional",
    "apostilleForVietnam": "accepted",
    "sources": [
      "https://monservicepublic.gouv.mc/",
      "https://service-public-particuliers.gouv.mc/",
      "https://www.gouv.mc/",
      "https://www.france-visas.gouv.fr/",
      "https://www.legimonaco.mc/",
      "https://www.justice.mc/",
      "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41"
    ],
    "verifiedAt": "2026-12-25"
  },
  "Mongolia": {
    "blogSlug": "mongolia-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "available",
        "programLabel": "HG / C-Class Work Visa",
        "incomeFloorUsd": 218,
        "countsTowardPr": true
      },
      "unsponsored": {
        "status": "limited",
        "programLabel": "Investor (T / B1 Visa)",
        "savingsFloorUsd": 100000,
        "countsTowardPr": true
      },
      "remote": {
        "status": "closed"
      },
      "postgradBridge": {
        "status": "closed"
      },
      "vocational": {
        "status": "unknown"
      },
      "workingHoliday": {
        "status": "limited",
        "programLabel": "Work and Holiday (Australia only)"
      }
    },
    "settlement": {
      "prFeasibility": "selective-or-quota",
      "prYearsStandard": 5,
      "prLanguageCefr": "none",
      "citizenshipYearsStandard": 5,
      "citizenshipLanguageCefr": "unknown",
      "dualCitizenship": "not-allowed"
    },
    "spouseWorkRights": "conditional",
    "apostilleForVietnam": "accepted",
    "sources": [
      "https://evisa.mn/",
      "https://immigration.gov.mn/",
      "https://mlsp.gov.mn/",
      "https://investmongolia.gov.mn/",
      "https://legalinfo.mn/",
      "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41",
      "https://www.mongolbank.mn/",
      "https://canberra.embassy.mn/page/804"
    ],
    "verifiedAt": "2026-12-25"
  },
  "Montenegro": {
    "blogSlug": "montenegro-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "limited",
        "programLabel": "Work Permit / d.o.o. Director",
        "countsTowardPr": true
      },
      "unsponsored": {
        "status": "limited",
        "programLabel": "Property TRP (€150k)",
        "savingsFloorUsd": 160500,
        "countsTowardPr": false
      },
      "remote": {
        "status": "available",
        "programLabel": "Digital Nomad (2+2 yrs)",
        "incomeFloorUsd": 1926,
        "countsTowardPr": false
      },
      "postgradBridge": {
        "status": "closed"
      },
      "vocational": {
        "status": "unknown"
      },
      "workingHoliday": {
        "status": "closed"
      }
    },
    "settlement": {
      "prFeasibility": "clear",
      "prYearsStandard": 5,
      "prLanguageCefr": "A1",
      "citizenshipYearsStandard": 10,
      "citizenshipLanguageCefr": "B1",
      "dualCitizenship": "not-allowed"
    },
    "spouseWorkRights": "conditional",
    "apostilleForVietnam": "accepted",
    "sources": [
      "https://www.gov.me/",
      "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41"
    ],
    "verifiedAt": "2026-12-25"
  },
  "Morocco": {
    "blogSlug": "morocco-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "limited",
        "programLabel": "ANAPEC / CTE",
        "countsTowardPr": true
      },
      "unsponsored": {
        "status": "limited",
        "programLabel": "SARL / Visiteur",
        "countsTowardPr": true
      },
      "remote": {
        "status": "closed"
      },
      "postgradBridge": {
        "status": "closed"
      },
      "vocational": {
        "status": "closed"
      },
      "workingHoliday": {
        "status": "closed"
      }
    },
    "settlement": {
      "prFeasibility": "selective-or-quota",
      "prYearsStandard": 4,
      "prLanguageCefr": "none",
      "citizenshipYearsStandard": 5,
      "citizenshipLanguageCefr": "unknown",
      "dualCitizenship": "allowed"
    },
    "spouseWorkRights": "conditional",
    "apostilleForVietnam": "accepted",
    "sources": [
      "https://www.acces-maroc.ma",
      "https://www.diplomatie.ma",
      "https://taechir.travail.gov.ma",
      "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41"
    ],
    "verifiedAt": "2026-12-25"
  },
  "Namibia": {
    "blogSlug": "namibia-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "available",
        "programLabel": "Employment Permit (1–2 yrs)",
        "countsTowardPr": true
      },
      "unsponsored": {
        "status": "available",
        "programLabel": "Investor / Business Permit (up to 5 yrs)",
        "countsTowardPr": true
      },
      "remote": {
        "status": "limited",
        "programLabel": "Digital Nomad Visa (6m)",
        "incomeFloorUsd": 2000,
        "countsTowardPr": false
      },
      "postgradBridge": {
        "status": "closed"
      },
      "vocational": {
        "status": "closed"
      },
      "workingHoliday": {
        "status": "closed"
      }
    },
    "settlement": {
      "prFeasibility": "selective-or-quota",
      "prYearsStandard": 5,
      "prLanguageCefr": "none",
      "citizenshipYearsStandard": 10,
      "citizenshipLanguageCefr": "unknown",
      "dualCitizenship": "not-allowed"
    },
    "spouseWorkRights": "conditional",
    "apostilleForVietnam": "accepted",
    "sources": [
      "https://mha.gov.na/",
      "https://eservices.mhaiss.gov.na/",
      "https://nipdb.com/",
      "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41",
      "https://www.lac.org.na/",
      "https://namibiaembassyusa.org/"
    ],
    "verifiedAt": "2026-12-25"
  },
  "Nepal": {
    "blogSlug": "nepal-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "limited",
        "programLabel": "Working Visa & Labor Permit",
        "countsTowardPr": false
      },
      "unsponsored": {
        "status": "limited",
        "programLabel": "Business Visa (FDI) / Residential",
        "savingsFloorUsd": 134517,
        "countsTowardPr": false
      },
      "remote": {
        "status": "closed"
      },
      "postgradBridge": {
        "status": "closed",
        "savingsFloorUsd": 3000,
        "countsTowardPr": false
      },
      "vocational": {
        "status": "unknown"
      },
      "workingHoliday": {
        "status": "closed"
      }
    },
    "settlement": {
      "prFeasibility": "closed",
      "prLanguageCefr": "unknown",
      "citizenshipLanguageCefr": "unknown",
      "dualCitizenship": "not-allowed"
    },
    "spouseWorkRights": "conditional",
    "apostilleForVietnam": "non-member",
    "sources": [
      "https://www.immigration.gov.np/",
      "https://nepaliport.immigration.gov.np/",
      "https://www.doind.gov.np/",
      "https://imis.doind.gov.np/",
      "https://www.moha.gov.np/",
      "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41"
    ],
    "verifiedAt": "2026-12-25"
  },
  "Netherlands": {
    "blogSlug": "netherlands-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "available",
        "programLabel": "Kennismigrant / EU Blue Card",
        "incomeFloorUsd": 4669,
        "countsTowardPr": true
      },
      "unsponsored": {
        "status": "available",
        "programLabel": "Orientation Year (Zoekjaar)",
        "countsTowardPr": false
      },
      "remote": {
        "status": "closed"
      },
      "postgradBridge": {
        "status": "available",
        "programLabel": "Orientation Year (Zoekjaar)",
        "postStudyMonths": 12,
        "countsTowardPr": false
      },
      "vocational": {
        "status": "closed"
      },
      "workingHoliday": {
        "status": "limited",
        "programLabel": "Working Holiday (Not VN)"
      }
    },
    "settlement": {
      "prFeasibility": "clear",
      "prYearsStandard": 5,
      "prLanguageCefr": "A2",
      "citizenshipYearsStandard": 5,
      "citizenshipLanguageCefr": "A2",
      "dualCitizenship": "restricted"
    },
    "spouseWorkRights": "open",
    "apostilleForVietnam": "accepted",
    "sources": [
      "https://ind.nl/"
    ],
    "verifiedAt": "2026-12-25"
  },
  "New Zealand": {
    "blogSlug": "new-zealand-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "available",
        "programLabel": "AEWV / SMC / Green List",
        "countsTowardPr": true
      },
      "unsponsored": {
        "status": "closed"
      },
      "remote": {
        "status": "closed"
      },
      "postgradBridge": {
        "status": "available",
        "programLabel": "Post-Study Work Visa",
        "savingsFloorUsd": 10716,
        "postStudyMonths": 36
      },
      "vocational": {
        "status": "closed"
      },
      "workingHoliday": {
        "status": "limited",
        "programLabel": "Working Holiday (VN: 200/yr)",
        "savingsFloorUsd": 2254,
        "countsTowardPr": false
      }
    },
    "settlement": {
      "prFeasibility": "clear",
      "prYearsStandard": 2,
      "prLanguageCefr": "none",
      "citizenshipYearsStandard": 5,
      "citizenshipLanguageCefr": "none",
      "dualCitizenship": "allowed"
    },
    "spouseWorkRights": "open",
    "apostilleForVietnam": "accepted",
    "sources": [
      "https://www.immigration.govt.nz/"
    ],
    "verifiedAt": "2026-12-25"
  },
  "Nicaragua": {
    "blogSlug": "nicaragua-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "available",
        "programLabel": "Residencia Temporal (Art. 14 90/10)",
        "countsTowardPr": false
      },
      "unsponsored": {
        "status": "available",
        "programLabel": "Rentista / Pensionado / Inversionista",
        "incomeFloorUsd": 750,
        "savingsFloorUsd": 30000,
        "countsTowardPr": false
      },
      "remote": {
        "status": "closed"
      },
      "postgradBridge": {
        "status": "closed"
      },
      "vocational": {
        "status": "unknown"
      },
      "workingHoliday": {
        "status": "closed"
      }
    },
    "settlement": {
      "prFeasibility": "selective-or-quota",
      "prLanguageCefr": "none",
      "citizenshipYearsStandard": 4,
      "citizenshipYearsFastTrack": 2,
      "citizenshipLanguageCefr": "A2",
      "dualCitizenship": "not-allowed"
    },
    "spouseWorkRights": "conditional",
    "apostilleForVietnam": "accepted",
    "sources": [
      "https://www.mint.gob.ni/migracion/tramites/solicitud-de-residencia-temporal",
      "https://www.mint.gob.ni/migracion/tramites/solicitud-de-residencia-permanente",
      "https://tramitesconsulares.mint.gob.ni/",
      "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41",
      "https://www.asamblea.gob.ni/",
      "https://ni.usembassy.gov/"
    ],
    "verifiedAt": "2026-12-25"
  },
  "Nigeria": {
    "blogSlug": "nigeria-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "limited",
        "programLabel": "STR → e-CERPAC (R2A)",
        "countsTowardPr": false
      },
      "unsponsored": {
        "status": "limited",
        "programLabel": "Business Permit / N3 Investor",
        "savingsFloorUsd": 71400
      },
      "remote": {
        "status": "closed"
      },
      "postgradBridge": {
        "status": "closed",
        "programLabel": "Student e-CERPAC (R7A)",
        "countsTowardPr": false
      },
      "vocational": {
        "status": "closed"
      },
      "workingHoliday": {
        "status": "closed"
      }
    },
    "settlement": {
      "prFeasibility": "selective-or-quota",
      "prLanguageCefr": "none",
      "citizenshipYearsStandard": 15,
      "citizenshipLanguageCefr": "unknown",
      "dualCitizenship": "restricted"
    },
    "spouseWorkRights": "conditional",
    "apostilleForVietnam": "non-member",
    "sources": [
      "https://www.immigration.gov.ng/",
      "https://evisa.immigration.gov.ng/",
      "https://cerpac.immigration.gov.ng/",
      "https://lecard.immigration.gov.ng/",
      "https://ecitibiz.interior.gov.ng/",
      "https://interior.gov.ng/",
      "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41"
    ],
    "verifiedAt": "2026-12-25"
  },
  "North Macedonia": {
    "blogSlug": "north-macedonia-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "available",
        "programLabel": "Work Permit + TRP (Quota)",
        "countsTowardPr": true
      },
      "unsponsored": {
        "status": "limited",
        "programLabel": "DOO / DOOEL Founder TRP",
        "savingsFloorUsd": 5350,
        "countsTowardPr": true
      },
      "remote": {
        "status": "closed"
      },
      "postgradBridge": {
        "status": "limited",
        "programLabel": "Student TRP (No Job-Seeker)",
        "countsTowardPr": false
      },
      "vocational": {
        "status": "unknown"
      },
      "workingHoliday": {
        "status": "closed"
      }
    },
    "settlement": {
      "prFeasibility": "clear",
      "prYearsStandard": 5,
      "prLanguageCefr": "A1",
      "citizenshipYearsStandard": 7,
      "citizenshipLanguageCefr": "A1",
      "dualCitizenship": "restricted"
    },
    "spouseWorkRights": "conditional",
    "apostilleForVietnam": "accepted",
    "sources": [
      "https://www.mfa.gov.mk/",
      "https://www.mvr.gov.mk/",
      "https://av.gov.mk/",
      "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41",
      "https://www.refworld.org/"
    ],
    "verifiedAt": "2026-12-25"
  },
  "Norway": {
    "blogSlug": "norway-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "available",
        "programLabel": "Skilled Worker Permit",
        "incomeFloorUsd": 4561,
        "countsTowardPr": true
      },
      "unsponsored": {
        "status": "closed"
      },
      "remote": {
        "status": "closed"
      },
      "postgradBridge": {
        "status": "available",
        "programLabel": "Study → Job Seeker",
        "savingsFloorUsd": 17107,
        "postStudyMonths": 12,
        "countsTowardPr": false
      },
      "vocational": {
        "status": "closed"
      },
      "workingHoliday": {
        "status": "limited",
        "programLabel": "Working Holiday (Not VN)"
      }
    },
    "settlement": {
      "prFeasibility": "clear",
      "prYearsStandard": 3,
      "prLanguageCefr": "A2",
      "citizenshipYearsStandard": 8,
      "citizenshipYearsFastTrack": 6,
      "citizenshipLanguageCefr": "B1",
      "dualCitizenship": "allowed"
    },
    "spouseWorkRights": "open",
    "apostilleForVietnam": "unknown",
    "sources": [
      "https://www.udi.no/"
    ],
    "verifiedAt": "2026-12-25"
  },
  "Oman": {
    "blogSlug": "oman-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "available",
        "programLabel": "Employment Visa / Resident Card",
        "countsTowardPr": false
      },
      "unsponsored": {
        "status": "limited",
        "programLabel": "Golden Residency (10-yr)",
        "countsTowardPr": false
      },
      "remote": {
        "status": "closed"
      },
      "postgradBridge": {
        "status": "limited",
        "programLabel": "Student Visa (No Job-Seeker)",
        "countsTowardPr": false
      },
      "vocational": {
        "status": "unknown"
      },
      "workingHoliday": {
        "status": "closed"
      }
    },
    "settlement": {
      "prFeasibility": "closed",
      "prLanguageCefr": "none",
      "citizenshipYearsStandard": 15,
      "citizenshipLanguageCefr": "unknown",
      "dualCitizenship": "not-allowed"
    },
    "spouseWorkRights": "conditional",
    "apostilleForVietnam": "accepted",
    "sources": [
      "https://evisa.rop.gov.om",
      "https://www.rop.gov.om",
      "https://www.gov.om",
      "https://experienceoman.om",
      "https://www.taxoman.gov.om",
      "https://decree.om",
      "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41",
      "https://www.pwc.com"
    ],
    "verifiedAt": "2026-12-25"
  },
  "Pakistan": {
    "blogSlug": "pakistan-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "limited",
        "programLabel": "Work Visa (SECP / BOI)",
        "countsTowardPr": false
      },
      "unsponsored": {
        "status": "limited",
        "programLabel": "Business Visa (VPA / 5-yr)",
        "countsTowardPr": false
      },
      "remote": {
        "status": "closed"
      },
      "postgradBridge": {
        "status": "closed",
        "countsTowardPr": false
      },
      "vocational": {
        "status": "unknown"
      },
      "workingHoliday": {
        "status": "closed"
      }
    },
    "settlement": {
      "prFeasibility": "closed",
      "prLanguageCefr": "none",
      "citizenshipYearsStandard": 5,
      "citizenshipLanguageCefr": "unknown",
      "dualCitizenship": "not-allowed"
    },
    "spouseWorkRights": "conditional",
    "apostilleForVietnam": "accepted",
    "sources": [
      "https://visa.nadra.gov.pk/",
      "https://invest.gov.pk/",
      "https://dgip.gov.pk/",
      "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41",
      "https://www.sbp.org.pk/",
      "https://www.vietcombank.com.vn/"
    ],
    "verifiedAt": "2026-12-25"
  },
  "Palau": {
    "blogSlug": "palau-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "available",
        "programLabel": "Foreign Worker Permit",
        "countsTowardPr": false
      },
      "unsponsored": {
        "status": "limited",
        "programLabel": "FIAC Investor Visa (FIB)",
        "countsTowardPr": false
      },
      "remote": {
        "status": "closed"
      },
      "postgradBridge": {
        "status": "closed"
      },
      "vocational": {
        "status": "unknown"
      },
      "workingHoliday": {
        "status": "closed"
      }
    },
    "settlement": {
      "prFeasibility": "closed",
      "prLanguageCefr": "none",
      "citizenshipLanguageCefr": "unknown",
      "dualCitizenship": "allowed"
    },
    "spouseWorkRights": "conditional",
    "apostilleForVietnam": "accepted",
    "sources": [
      "https://www.palaugov.pw/",
      "https://palautravel.pw/",
      "https://www.bcbp.pw/",
      "https://www.ministryofhrctd.pw/",
      "https://rns.id/",
      "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41"
    ],
    "verifiedAt": "2026-12-25"
  },
  "Panama": {
    "blogSlug": "panama-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "limited",
        "programLabel": "MITRADEL Work Permit (Decree 6/2023)",
        "countsTowardPr": true
      },
      "unsponsored": {
        "status": "available",
        "programLabel": "Qualified Investor / Self-Economic Solvency",
        "savingsFloorUsd": 100000,
        "countsTowardPr": true
      },
      "remote": {
        "status": "available",
        "programLabel": "Short-Stay Visa for Remote Workers",
        "incomeFloorUsd": 3000,
        "countsTowardPr": false
      },
      "postgradBridge": {
        "status": "limited",
        "programLabel": "Student Residence (6+ yrs PR route)",
        "countsTowardPr": false
      },
      "vocational": {
        "status": "unknown"
      },
      "workingHoliday": {
        "status": "closed"
      }
    },
    "settlement": {
      "prFeasibility": "selective-or-quota",
      "prYearsStandard": 2,
      "prLanguageCefr": "none",
      "citizenshipYearsStandard": 5,
      "citizenshipYearsFastTrack": 3,
      "citizenshipLanguageCefr": "B1",
      "dualCitizenship": "not-allowed"
    },
    "spouseWorkRights": "conditional",
    "apostilleForVietnam": "accepted",
    "sources": [
      "https://www.migracion.gob.pa/",
      "https://www.mici.gob.pa/",
      "https://www.mitradel.gob.pa/",
      "https://www.embassyofpanama.org/",
      "https://www.panamadigital.gob.pa/",
      "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41"
    ],
    "verifiedAt": "2026-12-25"
  },
  "Papua New Guinea": {
    "blogSlug": "papua-new-guinea-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "available",
        "programLabel": "Work Permit + Working Resident Visa",
        "countsTowardPr": true
      },
      "unsponsored": {
        "status": "limited",
        "programLabel": "Investor / Business (IPA Cert.)",
        "countsTowardPr": true
      },
      "remote": {
        "status": "closed"
      },
      "postgradBridge": {
        "status": "closed",
        "countsTowardPr": false
      },
      "vocational": {
        "status": "unknown"
      },
      "workingHoliday": {
        "status": "closed"
      }
    },
    "settlement": {
      "prFeasibility": "selective-or-quota",
      "prYearsStandard": 5,
      "prLanguageCefr": "none",
      "citizenshipYearsStandard": 8,
      "citizenshipLanguageCefr": "unknown",
      "dualCitizenship": "restricted"
    },
    "spouseWorkRights": "conditional",
    "apostilleForVietnam": "non-member",
    "sources": [
      "https://evisa.ica.gov.pg/",
      "https://ica.gov.pg/",
      "https://icsa.gov.pg/",
      "https://www.ipa.gov.pg/",
      "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41",
      "https://www.xe.com/"
    ],
    "verifiedAt": "2026-12-25"
  },
  "Paraguay": {
    "blogSlug": "paraguay-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "available",
        "programLabel": "Residencia Temporal (Ley 6984/2022)",
        "countsTowardPr": true
      },
      "unsponsored": {
        "status": "available",
        "programLabel": "SUACE Investor (USD 70,000)",
        "savingsFloorUsd": 70000,
        "countsTowardPr": true
      },
      "remote": {
        "status": "limited",
        "programLabel": "Residencia Temporal + RUC",
        "countsTowardPr": true
      },
      "postgradBridge": {
        "status": "limited",
        "programLabel": "Residencia Temporal (Estudiantes)",
        "countsTowardPr": true
      },
      "vocational": {
        "status": "unknown"
      },
      "workingHoliday": {
        "status": "closed"
      }
    },
    "settlement": {
      "prFeasibility": "clear",
      "prYearsStandard": 2,
      "prLanguageCefr": "none",
      "citizenshipYearsStandard": 5,
      "citizenshipLanguageCefr": "unknown",
      "dualCitizenship": "restricted"
    },
    "spouseWorkRights": "open",
    "apostilleForVietnam": "accepted",
    "sources": [
      "https://www.migraciones.gov.py/",
      "https://www.mre.gov.py/",
      "https://www.embapar.jp/",
      "https://www.dnit.gov.py/",
      "https://www.suace.gov.py/",
      "https://www.mic.gov.py/",
      "https://www.pj.gov.py/",
      "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41"
    ],
    "verifiedAt": "2026-12-25"
  },
  "Peru": {
    "blogSlug": "peru-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "available",
        "programLabel": "Trabajador Residente",
        "countsTowardPr": true
      },
      "unsponsored": {
        "status": "available",
        "programLabel": "Rentista / Inversionista",
        "incomeFloorUsd": 1000,
        "savingsFloorUsd": 143184,
        "countsTowardPr": true
      },
      "remote": {
        "status": "limited",
        "programLabel": "Nómada Digital (DL 1582)"
      },
      "postgradBridge": {
        "status": "limited",
        "programLabel": "Formación Residente",
        "countsTowardPr": false
      },
      "vocational": {
        "status": "unknown"
      },
      "workingHoliday": {
        "status": "closed"
      }
    },
    "settlement": {
      "prFeasibility": "clear",
      "prYearsStandard": 3,
      "prLanguageCefr": "none",
      "citizenshipYearsStandard": 2,
      "citizenshipLanguageCefr": "unknown",
      "dualCitizenship": "allowed"
    },
    "spouseWorkRights": "open",
    "apostilleForVietnam": "accepted",
    "sources": [
      "https://www.gob.pe/migraciones",
      "https://www.migraciones.gob.pe/",
      "https://www.consulado.pe/",
      "https://www.elperuano.pe/",
      "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41"
    ],
    "verifiedAt": "2026-12-25"
  },
  "Philippines": {
    "blogSlug": "philippines-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "available",
        "programLabel": "9(g) + DOLE AEP",
        "countsTowardPr": false
      },
      "unsponsored": {
        "status": "limited",
        "programLabel": "SRRV / SIRV ($75k)",
        "savingsFloorUsd": 75000,
        "countsTowardPr": false
      },
      "remote": {
        "status": "limited",
        "programLabel": "EO 86 DNV (Pending)",
        "countsTowardPr": false
      },
      "postgradBridge": {
        "status": "closed"
      },
      "vocational": {
        "status": "unknown"
      },
      "workingHoliday": {
        "status": "closed"
      }
    },
    "settlement": {
      "prFeasibility": "selective-or-quota",
      "prLanguageCefr": "none",
      "citizenshipYearsStandard": 10,
      "citizenshipYearsFastTrack": 5,
      "citizenshipLanguageCefr": "unknown",
      "dualCitizenship": "not-allowed"
    },
    "spouseWorkRights": "conditional",
    "apostilleForVietnam": "accepted",
    "sources": [
      "https://www.immigration.gov.ph",
      "https://www.dole.gov.ph",
      "https://ble.dole.gov.ph",
      "https://www.peza.gov.ph",
      "https://boi.gov.ph",
      "https://www.pra.gov.ph",
      "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41",
      "https://lawphil.net/statutes/comacts/ca_473_1939.html"
    ],
    "verifiedAt": "2026-12-25"
  },
  "Poland": {
    "blogSlug": "poland-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "available",
        "programLabel": "EU Blue Card / Work Permit",
        "incomeFloorUsd": 3215,
        "countsTowardPr": true
      },
      "unsponsored": {
        "status": "closed"
      },
      "remote": {
        "status": "closed"
      },
      "postgradBridge": {
        "status": "available",
        "programLabel": "Graduate Residence Permit"
      },
      "vocational": {
        "status": "closed"
      },
      "workingHoliday": {
        "status": "limited",
        "programLabel": "Working Holiday (Not VN)"
      }
    },
    "settlement": {
      "prFeasibility": "clear",
      "prYearsStandard": 5,
      "prLanguageCefr": "unknown",
      "citizenshipYearsStandard": 8,
      "citizenshipLanguageCefr": "B1",
      "dualCitizenship": "allowed"
    },
    "spouseWorkRights": "open",
    "apostilleForVietnam": "accepted",
    "sources": [
      "https://www.gov.pl/web/udsc-en"
    ],
    "verifiedAt": "2026-12-25"
  },
  "Portugal": {
    "blogSlug": "portugal-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "available",
        "programLabel": "D1 / D3 / EU Blue Card",
        "incomeFloorUsd": 984,
        "countsTowardPr": true
      },
      "unsponsored": {
        "status": "limited",
        "programLabel": "D7 / High-Skill Job Seeker",
        "incomeFloorUsd": 984,
        "countsTowardPr": true
      },
      "remote": {
        "status": "available",
        "programLabel": "D8 Digital Nomad",
        "incomeFloorUsd": 3936,
        "countsTowardPr": true
      },
      "postgradBridge": {
        "status": "limited",
        "programLabel": "D4 Student Visa",
        "savingsFloorUsd": 11809
      },
      "vocational": {
        "status": "unknown"
      },
      "workingHoliday": {
        "status": "limited",
        "programLabel": "Youth Mobility"
      }
    },
    "settlement": {
      "prFeasibility": "clear",
      "prYearsStandard": 5,
      "prLanguageCefr": "A2",
      "citizenshipYearsStandard": 10,
      "citizenshipLanguageCefr": "unknown",
      "dualCitizenship": "allowed"
    },
    "spouseWorkRights": "open",
    "apostilleForVietnam": "accepted",
    "sources": [
      "https://aima.gov.pt/"
    ],
    "verifiedAt": "2026-12-25"
  },
  "Qatar": {
    "blogSlug": "qatar-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "available",
        "programLabel": "Work Visa / QID",
        "incomeFloorUsd": 495,
        "countsTowardPr": true
      },
      "unsponsored": {
        "status": "limited",
        "programLabel": "Property Residency",
        "savingsFloorUsd": 200000,
        "countsTowardPr": true
      },
      "remote": {
        "status": "closed"
      },
      "postgradBridge": {
        "status": "limited",
        "programLabel": "Student RP (No Job-Seeker)",
        "countsTowardPr": false
      },
      "vocational": {
        "status": "unknown"
      },
      "workingHoliday": {
        "status": "closed"
      }
    },
    "settlement": {
      "prFeasibility": "selective-or-quota",
      "prYearsStandard": 20,
      "prLanguageCefr": "unknown",
      "citizenshipYearsStandard": 25,
      "citizenshipLanguageCefr": "unknown",
      "dualCitizenship": "not-allowed"
    },
    "spouseWorkRights": "conditional",
    "apostilleForVietnam": "non-member",
    "sources": [
      "https://www.moi.gov.qa",
      "https://hukoomi.gov.qa",
      "https://hayya.qa",
      "https://www.aqarat.gov.qa",
      "https://www.gta.gov.qa",
      "https://taxsummaries.pwc.com",
      "https://www.hcch.net/en/instruments/conventions/status-table/?cid=12",
      "https://www.almeezan.qa",
      "https://www.ilo.org",
      "https://www.vietcombank.com.vn"
    ],
    "verifiedAt": "2026-12-25"
  },
  "Romania": {
    "blogSlug": "romania-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "available",
        "programLabel": "EU Blue Card (D/AM1)",
        "incomeFloorUsd": 1836,
        "countsTowardPr": true
      },
      "unsponsored": {
        "status": "limited",
        "programLabel": "Commercial Activity (D/AC)",
        "savingsFloorUsd": 53425,
        "countsTowardPr": true
      },
      "remote": {
        "status": "available",
        "programLabel": "Digital Nomad (D/AS)",
        "incomeFloorUsd": 5508,
        "countsTowardPr": false
      },
      "postgradBridge": {
        "status": "available",
        "programLabel": "Study + 9m Job-Seeker",
        "savingsFloorUsd": 5184,
        "postStudyMonths": 9,
        "countsTowardPr": true
      },
      "vocational": {
        "status": "limited",
        "programLabel": "D/AM2 Shortage Worker",
        "incomeFloorUsd": 864,
        "countsTowardPr": true
      },
      "workingHoliday": {
        "status": "limited",
        "programLabel": "Working Holiday"
      }
    },
    "settlement": {
      "prFeasibility": "clear",
      "prYearsStandard": 5,
      "prLanguageCefr": "A2",
      "citizenshipYearsStandard": 8,
      "citizenshipYearsFastTrack": 5,
      "citizenshipLanguageCefr": "B1",
      "dualCitizenship": "allowed"
    },
    "spouseWorkRights": "conditional",
    "apostilleForVietnam": "accepted",
    "sources": [
      "https://igi.mai.gov.ro/",
      "https://workinromania.gov.ro/",
      "https://www.mae.ro/",
      "https://evisa.mae.ro/"
    ],
    "verifiedAt": "2026-12-25"
  },
  "Russia": {
    "blogSlug": "russia-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "available",
        "programLabel": "HQS / VKS",
        "incomeFloorUsd": 2985,
        "countsTowardPr": true
      },
      "unsponsored": {
        "status": "limited",
        "programLabel": "RVP Quota",
        "countsTowardPr": true
      },
      "remote": {
        "status": "closed"
      },
      "postgradBridge": {
        "status": "limited",
        "programLabel": "Student -> VNZh (Red Diploma)"
      },
      "vocational": {
        "status": "unknown"
      },
      "workingHoliday": {
        "status": "closed"
      }
    },
    "settlement": {
      "prFeasibility": "selective-or-quota",
      "prLanguageCefr": "unknown",
      "citizenshipYearsStandard": 5,
      "citizenshipLanguageCefr": "unknown",
      "dualCitizenship": "allowed"
    },
    "spouseWorkRights": "conditional",
    "apostilleForVietnam": "accepted",
    "sources": [
      "https://мвд.рф/",
      "https://vietnam.mid.ru/"
    ],
    "verifiedAt": "2026-12-25"
  },
  "Rwanda": {
    "blogSlug": "rwanda-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "available",
        "programLabel": "Class H1/H2 Work Permit",
        "countsTowardPr": true
      },
      "unsponsored": {
        "status": "limited",
        "programLabel": "Investor / Entrepreneur",
        "countsTowardPr": true
      },
      "remote": {
        "status": "closed"
      },
      "postgradBridge": {
        "status": "limited",
        "programLabel": "P2 Graduate Permit",
        "postStudyMonths": 12,
        "countsTowardPr": false
      },
      "vocational": {
        "status": "closed"
      },
      "workingHoliday": {
        "status": "closed"
      }
    },
    "settlement": {
      "prFeasibility": "clear",
      "prYearsStandard": 10,
      "prLanguageCefr": "none",
      "citizenshipYearsStandard": 15,
      "citizenshipLanguageCefr": "none",
      "dualCitizenship": "allowed"
    },
    "spouseWorkRights": "conditional",
    "apostilleForVietnam": "accepted",
    "sources": [
      "https://www.migration.gov.rw",
      "https://www.irembo.gov.rw",
      "https://www.rdb.rw",
      "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41",
      "https://www.visitrwanda.com"
    ],
    "verifiedAt": "2026-12-25"
  },
  "Saint Kitts and Nevis": {
    "blogSlug": "saint-kitts-and-nevis-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "limited",
        "programLabel": "Work Permit (Ministry of Labour)",
        "countsTowardPr": true
      },
      "unsponsored": {
        "status": "limited",
        "programLabel": "Citizenship by Investment (CBI)",
        "countsTowardPr": false
      },
      "remote": {
        "status": "closed"
      },
      "postgradBridge": {
        "status": "closed",
        "countsTowardPr": false
      },
      "vocational": {
        "status": "unknown"
      },
      "workingHoliday": {
        "status": "closed"
      }
    },
    "settlement": {
      "prFeasibility": "selective-or-quota",
      "prYearsStandard": 7,
      "prLanguageCefr": "none",
      "citizenshipYearsStandard": 14,
      "citizenshipLanguageCefr": "unknown",
      "dualCitizenship": "allowed"
    },
    "spouseWorkRights": "conditional",
    "apostilleForVietnam": "accepted",
    "sources": [
      "https://www.ciu.gov.kn",
      "https://evisa.stkittsnevisonline.com/",
      "https://www.knatravelform.kn",
      "https://mofa.gov.kn",
      "https://www.gov.kn",
      "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41",
      "https://lawcommission.gov.kn"
    ],
    "verifiedAt": "2026-12-25"
  },
  "Saint Lucia": {
    "blogSlug": "saint-lucia-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "available",
        "programLabel": "Work Permit (Dept. of Labour)",
        "countsTowardPr": true
      },
      "unsponsored": {
        "status": "limited",
        "programLabel": "CIP ($240k NEF / $300k RE or Bond)",
        "countsTowardPr": true
      },
      "remote": {
        "status": "available",
        "programLabel": "Live It Saint Lucia (12 mo)",
        "countsTowardPr": false
      },
      "postgradBridge": {
        "status": "closed"
      },
      "vocational": {
        "status": "unknown"
      },
      "workingHoliday": {
        "status": "closed"
      }
    },
    "settlement": {
      "prFeasibility": "selective-or-quota",
      "prYearsStandard": 5,
      "prLanguageCefr": "none",
      "citizenshipYearsStandard": 7,
      "citizenshipLanguageCefr": "unknown",
      "dualCitizenship": "allowed"
    },
    "spouseWorkRights": "conditional",
    "apostilleForVietnam": "accepted",
    "sources": [
      "https://www.govt.lc/",
      "https://www.stlucia.org/en/liveit/",
      "https://cipsaintlucia.com/",
      "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41",
      "https://travelslu.govt.lc/",
      "https://externalaffairs.gov.lc/"
    ],
    "verifiedAt": "2026-12-25"
  },
  "Saint Vincent and the Grenadines": {
    "blogSlug": "saint-vincent-and-the-grenadines-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "available",
        "programLabel": "Work Permit + Temp. Residence (PMO)",
        "countsTowardPr": true
      },
      "unsponsored": {
        "status": "limited",
        "programLabel": "Self-Employed / Alien’s Land-Holding Licence",
        "countsTowardPr": true
      },
      "remote": {
        "status": "closed"
      },
      "postgradBridge": {
        "status": "closed",
        "countsTowardPr": false
      },
      "vocational": {
        "status": "unknown"
      },
      "workingHoliday": {
        "status": "closed"
      }
    },
    "settlement": {
      "prFeasibility": "selective-or-quota",
      "prYearsStandard": 7,
      "prLanguageCefr": "none",
      "citizenshipYearsStandard": 7,
      "citizenshipLanguageCefr": "unknown",
      "dualCitizenship": "allowed"
    },
    "spouseWorkRights": "conditional",
    "apostilleForVietnam": "accepted",
    "sources": [
      "https://pmoffice.gov.vc/",
      "https://pmoffice.gov.vc/index.php/forms",
      "https://security.gov.vc/",
      "https://finance.gov.vc/",
      "https://legal.gov.vc/",
      "https://www.svgconsulate.vc/",
      "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41"
    ],
    "verifiedAt": "2026-12-25"
  },
  "Samoa": {
    "blogSlug": "samoa-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "limited",
        "programLabel": "Employment TRP",
        "countsTowardPr": true
      },
      "unsponsored": {
        "status": "limited",
        "programLabel": "Business & Investment TRP",
        "countsTowardPr": true
      },
      "remote": {
        "status": "closed"
      },
      "postgradBridge": {
        "status": "closed",
        "countsTowardPr": false
      },
      "vocational": {
        "status": "closed"
      },
      "workingHoliday": {
        "status": "closed"
      }
    },
    "settlement": {
      "prFeasibility": "selective-or-quota",
      "prYearsStandard": 5,
      "prLanguageCefr": "none",
      "citizenshipYearsStandard": 5,
      "citizenshipLanguageCefr": "none",
      "dualCitizenship": "allowed"
    },
    "spouseWorkRights": "conditional",
    "apostilleForVietnam": "accepted",
    "sources": [
      "https://www.immigration.gov.ws/",
      "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41",
      "https://www.mygov.gov.ws/",
      "https://www.mcil.gov.ws/"
    ],
    "verifiedAt": "2026-12-25"
  },
  "San Marino": {
    "blogSlug": "san-marino-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "limited",
        "programLabel": "Work Stay Permit (Quota)",
        "countsTowardPr": true
      },
      "unsponsored": {
        "status": "limited",
        "programLabel": "Elective / Atypical Residency",
        "countsTowardPr": true
      },
      "remote": {
        "status": "closed"
      },
      "postgradBridge": {
        "status": "closed"
      },
      "vocational": {
        "status": "closed"
      },
      "workingHoliday": {
        "status": "closed"
      }
    },
    "settlement": {
      "prFeasibility": "selective-or-quota",
      "prYearsStandard": 5,
      "prLanguageCefr": "none",
      "citizenshipYearsStandard": 20,
      "citizenshipYearsFastTrack": 10,
      "citizenshipLanguageCefr": "B1",
      "dualCitizenship": "allowed"
    },
    "spouseWorkRights": "conditional",
    "apostilleForVietnam": "accepted",
    "sources": [
      "https://www.esteri.sm/",
      "https://www.gov.sm/pub1/GovSM/Situazioni-di-vita/Ottenere-il-permesso-di-soggiorno.html",
      "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41",
      "https://www.interni.sm/",
      "https://www.iss.sm/"
    ],
    "verifiedAt": "2026-12-25"
  },
  "Saudi Arabia": {
    "blogSlug": "saudi-arabia-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "available",
        "programLabel": "Work Visa (Iqama via Qiwa)",
        "countsTowardPr": false
      },
      "unsponsored": {
        "status": "limited",
        "programLabel": "Premium Residency (7 tracks)",
        "savingsFloorUsd": 26667,
        "countsTowardPr": false
      },
      "remote": {
        "status": "closed"
      },
      "postgradBridge": {
        "status": "limited",
        "programLabel": "Student Iqama (No Job-Seeker)",
        "countsTowardPr": false
      },
      "vocational": {
        "status": "unknown"
      },
      "workingHoliday": {
        "status": "closed"
      }
    },
    "settlement": {
      "prFeasibility": "selective-or-quota",
      "prLanguageCefr": "none",
      "citizenshipYearsStandard": 10,
      "citizenshipLanguageCefr": "unknown",
      "dualCitizenship": "not-allowed"
    },
    "spouseWorkRights": "conditional",
    "apostilleForVietnam": "accepted",
    "sources": [
      "https://www.hrsd.gov.sa/",
      "https://www.qiwa.sa/",
      "https://saprc.gov.sa/",
      "https://www.my.gov.sa/",
      "https://www.mcit.gov.sa/",
      "https://studyinsaudi.moe.gov.sa/",
      "https://www.visitsaudi.com/",
      "https://ksavisa.sa/",
      "https://www.ajeer.com.sa/",
      "https://taxsummaries.pwc.com/saudi-arabia/individual/taxes-on-personal-income",
      "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41"
    ],
    "verifiedAt": "2026-12-25"
  },
  "Senegal": {
    "blogSlug": "senegal-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "available",
        "programLabel": "Work Contract + CIE (5 yr)",
        "countsTowardPr": true
      },
      "unsponsored": {
        "status": "limited",
        "programLabel": "SUARL/SARL Investor CIE",
        "countsTowardPr": true
      },
      "remote": {
        "status": "closed"
      },
      "postgradBridge": {
        "status": "closed"
      },
      "vocational": {
        "status": "unknown"
      },
      "workingHoliday": {
        "status": "closed"
      }
    },
    "settlement": {
      "prFeasibility": "clear",
      "prYearsStandard": 5,
      "prLanguageCefr": "none",
      "citizenshipYearsStandard": 10,
      "citizenshipYearsFastTrack": 5,
      "citizenshipLanguageCefr": "unknown",
      "dualCitizenship": "allowed"
    },
    "spouseWorkRights": "conditional",
    "apostilleForVietnam": "accepted",
    "sources": [
      "https://servicepublic.gouv.sn/",
      "https://diplomatie.gouv.sn/",
      "https://dgtss.gouv.sn/",
      "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41"
    ],
    "verifiedAt": "2026-12-25"
  },
  "Serbia": {
    "blogSlug": "serbia-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "available",
        "programLabel": "Single Permit (Jedinstvena dozvola)",
        "incomeFloorUsd": 802,
        "countsTowardPr": true
      },
      "unsponsored": {
        "status": "available",
        "programLabel": "Preduzetnik / d.o.o. / Talent (1y)",
        "countsTowardPr": true
      },
      "remote": {
        "status": "limited",
        "programLabel": "Preduzetnik Paušal (no DNV)",
        "countsTowardPr": true
      },
      "postgradBridge": {
        "status": "limited",
        "programLabel": "Student TRP (50% PR credit)",
        "countsTowardPr": false
      },
      "vocational": {
        "status": "unknown"
      },
      "workingHoliday": {
        "status": "closed"
      }
    },
    "settlement": {
      "prFeasibility": "clear",
      "prYearsStandard": 3,
      "prLanguageCefr": "none",
      "citizenshipYearsStandard": 6,
      "citizenshipLanguageCefr": "none",
      "dualCitizenship": "restricted"
    },
    "spouseWorkRights": "open",
    "apostilleForVietnam": "accepted",
    "sources": [
      "https://www.mfa.gov.rs/en/citizens/travel-serbia/visa-requirements",
      "https://welcometoserbia.gov.rs/",
      "https://www.mup.gov.rs/",
      "https://www.nsz.gov.rs/",
      "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41",
      "https://www.paragraf.rs/propisi/zakon_o_strancima.html"
    ],
    "verifiedAt": "2026-12-25"
  },
  "Seychelles": {
    "blogSlug": "seychelles-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "available",
        "programLabel": "Gainful Occupation Permit (GOP)",
        "countsTowardPr": true
      },
      "unsponsored": {
        "status": "limited",
        "programLabel": "Investor PR ($1M+) / Self-Employed",
        "countsTowardPr": true
      },
      "remote": {
        "status": "available",
        "programLabel": "Workcation Retreat Program",
        "countsTowardPr": false
      },
      "postgradBridge": {
        "status": "closed"
      },
      "vocational": {
        "status": "unknown"
      },
      "workingHoliday": {
        "status": "closed"
      }
    },
    "settlement": {
      "prFeasibility": "selective-or-quota",
      "prYearsStandard": 5,
      "prLanguageCefr": "none",
      "citizenshipYearsStandard": 15,
      "citizenshipYearsFastTrack": 10,
      "citizenshipLanguageCefr": "unknown",
      "dualCitizenship": "allowed"
    },
    "spouseWorkRights": "no-work-or-no-dependents",
    "apostilleForVietnam": "accepted",
    "sources": [
      "https://www.ics.gov.sc/",
      "https://seychelles.govtas.com/",
      "https://www.employment.gov.sc/",
      "https://www.tourism.gov.sc/",
      "https://www.mfa.gov.sc/",
      "https://www.investinseychelles.com/",
      "https://www.statehouse.gov.sc/",
      "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41",
      "https://www.seychelles.com/"
    ],
    "verifiedAt": "2026-12-25"
  },
  "Singapore": {
    "blogSlug": "singapore-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "available",
        "programLabel": "Employment Pass / S Pass",
        "incomeFloorUsd": 2536,
        "countsTowardPr": true
      },
      "unsponsored": {
        "status": "unknown"
      },
      "remote": {
        "status": "closed"
      },
      "postgradBridge": {
        "status": "unknown"
      },
      "vocational": {
        "status": "unknown"
      },
      "workingHoliday": {
        "status": "limited",
        "programLabel": "Working Holiday Pass"
      }
    },
    "settlement": {
      "prFeasibility": "selective-or-quota",
      "prYearsStandard": 2,
      "prLanguageCefr": "unknown",
      "citizenshipYearsStandard": 4,
      "citizenshipLanguageCefr": "unknown",
      "dualCitizenship": "not-allowed"
    },
    "spouseWorkRights": "conditional",
    "apostilleForVietnam": "unknown",
    "sources": [
      "https://www.mom.gov.sg/"
    ],
    "verifiedAt": "2026-12-25"
  },
  "Slovakia": {
    "blogSlug": "slovakia-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "available",
        "programLabel": "Single Permit / EU Blue Card",
        "incomeFloorUsd": 980,
        "countsTowardPr": true
      },
      "unsponsored": {
        "status": "limited",
        "programLabel": "Živnosť / Business TRP (Quota)",
        "savingsFloorUsd": 10118,
        "countsTowardPr": true
      },
      "remote": {
        "status": "closed"
      },
      "postgradBridge": {
        "status": "available",
        "programLabel": "Study + 9m Job-Seeker",
        "savingsFloorUsd": 3794,
        "postStudyMonths": 9,
        "countsTowardPr": true
      },
      "vocational": {
        "status": "limited",
        "programLabel": "Shortage Permit / Visa D",
        "incomeFloorUsd": 980,
        "countsTowardPr": true
      },
      "workingHoliday": {
        "status": "limited",
        "programLabel": "Working Holiday"
      }
    },
    "settlement": {
      "prFeasibility": "clear",
      "prYearsStandard": 5,
      "prLanguageCefr": "A2",
      "citizenshipYearsStandard": 8,
      "citizenshipLanguageCefr": "unknown",
      "dualCitizenship": "allowed"
    },
    "spouseWorkRights": "conditional",
    "apostilleForVietnam": "accepted",
    "sources": [
      "https://www.mic.iom.sk/en/",
      "https://www.minv.sk/",
      "https://www.employment.gov.sk/",
      "https://www.upsvr.gov.sk/",
      "https://www.mzv.sk/en/web/en/visa-and-services/residence-of-foreign-nationals-in-slovakia",
      "https://www.hcch.net/"
    ],
    "verifiedAt": "2026-12-25"
  },
  "Slovenia": {
    "blogSlug": "slovenia-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "available",
        "programLabel": "Single Permit / Blue Card",
        "incomeFloorUsd": 1590,
        "countsTowardPr": true
      },
      "unsponsored": {
        "status": "limited",
        "programLabel": "Business / Self-Employed",
        "savingsFloorUsd": 53650,
        "countsTowardPr": true
      },
      "remote": {
        "status": "available",
        "programLabel": "Digital Nomad (1yr)",
        "incomeFloorUsd": 3646,
        "countsTowardPr": false
      },
      "postgradBridge": {
        "status": "available",
        "programLabel": "Study + 9m Job-Seeker",
        "savingsFloorUsd": 6534,
        "postStudyMonths": 9,
        "countsTowardPr": true
      },
      "vocational": {
        "status": "limited",
        "programLabel": "Shortage Trades (ZRSZ)",
        "incomeFloorUsd": 1590,
        "countsTowardPr": true
      },
      "workingHoliday": {
        "status": "limited",
        "programLabel": "Working Holiday"
      }
    },
    "settlement": {
      "prFeasibility": "clear",
      "prYearsStandard": 5,
      "prLanguageCefr": "A2",
      "citizenshipYearsStandard": 10,
      "citizenshipLanguageCefr": "A2",
      "dualCitizenship": "restricted"
    },
    "spouseWorkRights": "conditional",
    "apostilleForVietnam": "accepted",
    "sources": [
      "https://www.infotujci.si/",
      "https://www.gov.si/en/news/2025-11-21-temporary-residence-permit-for-digital-nomads/",
      "https://www.ess.gov.si/"
    ],
    "verifiedAt": "2026-12-25"
  },
  "South Africa": {
    "blogSlug": "south-africa-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "available",
        "programLabel": "Critical Skills / General Work",
        "incomeFloorUsd": 3060,
        "countsTowardPr": true
      },
      "unsponsored": {
        "status": "limited",
        "programLabel": "Business / CSWV",
        "countsTowardPr": true
      },
      "remote": {
        "status": "available",
        "programLabel": "Remote Work Visitor",
        "incomeFloorUsd": 3060,
        "countsTowardPr": false
      },
      "postgradBridge": {
        "status": "limited",
        "programLabel": "Study (no open PSW)",
        "countsTowardPr": false
      },
      "vocational": {
        "status": "closed"
      },
      "workingHoliday": {
        "status": "closed"
      }
    },
    "settlement": {
      "prFeasibility": "clear",
      "prYearsStandard": 5,
      "prLanguageCefr": "none",
      "citizenshipYearsStandard": 5,
      "citizenshipLanguageCefr": "unknown",
      "dualCitizenship": "allowed"
    },
    "spouseWorkRights": "conditional",
    "apostilleForVietnam": "accepted",
    "sources": [
      "https://www.gov.za",
      "https://www.dha.gov.za",
      "https://www.saflii.org",
      "https://www.hcch.net",
      "https://www.sars.gov.za"
    ],
    "verifiedAt": "2026-12-25"
  },
  "South Korea": {
    "blogSlug": "south-korea-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "available",
        "programLabel": "E-7-1 / E-7-4 / E-9",
        "incomeFloorUsd": 1935,
        "countsTowardPr": true
      },
      "unsponsored": {
        "status": "limited",
        "programLabel": "D-10 / F-2-7",
        "countsTowardPr": true
      },
      "remote": {
        "status": "available",
        "programLabel": "F-1-D Workation",
        "incomeFloorUsd": 3259,
        "countsTowardPr": false
      },
      "postgradBridge": {
        "status": "available",
        "programLabel": "D-2 -> D-10",
        "postStudyMonths": 36,
        "countsTowardPr": false
      },
      "vocational": {
        "status": "available",
        "programLabel": "EPS E-9 -> E-7-4",
        "incomeFloorUsd": 1617,
        "countsTowardPr": false
      },
      "workingHoliday": {
        "status": "limited",
        "programLabel": "H-1 Working Holiday"
      }
    },
    "settlement": {
      "prFeasibility": "selective-or-quota",
      "prYearsStandard": 3,
      "prLanguageCefr": "unknown",
      "citizenshipLanguageCefr": "unknown",
      "dualCitizenship": "restricted"
    },
    "spouseWorkRights": "conditional",
    "apostilleForVietnam": "accepted",
    "sources": [
      "https://www.hikorea.go.kr/"
    ],
    "verifiedAt": "2026-12-25"
  },
  "Spain": {
    "blogSlug": "spain-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "available",
        "programLabel": "EU Blue Card / Work",
        "incomeFloorUsd": 3655,
        "countsTowardPr": true
      },
      "unsponsored": {
        "status": "limited",
        "programLabel": "Arraigo (2-yr)",
        "countsTowardPr": true
      },
      "remote": {
        "status": "available",
        "programLabel": "Digital Nomad Visa",
        "incomeFloorUsd": 3047,
        "countsTowardPr": true
      },
      "postgradBridge": {
        "status": "available",
        "programLabel": "Student -> Work Conversion",
        "countsTowardPr": true
      },
      "vocational": {
        "status": "limited",
        "programLabel": "Arraigo Socioformativo"
      },
      "workingHoliday": {
        "status": "limited",
        "programLabel": "Working Holiday Visa"
      }
    },
    "settlement": {
      "prFeasibility": "clear",
      "prYearsStandard": 5,
      "prLanguageCefr": "unknown",
      "citizenshipYearsStandard": 10,
      "citizenshipLanguageCefr": "A2",
      "dualCitizenship": "not-allowed"
    },
    "spouseWorkRights": "open",
    "apostilleForVietnam": "accepted",
    "sources": [
      "https://www.inclusion.gob.es/"
    ],
    "verifiedAt": "2026-12-25"
  },
  "Sri Lanka": {
    "blogSlug": "sri-lanka-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "limited",
        "programLabel": "Employment Residence Visa (BOI / Line Ministry)",
        "countsTowardPr": false
      },
      "unsponsored": {
        "status": "limited",
        "programLabel": "Investor Residence Visa / My Dream Home (55+)",
        "savingsFloorUsd": 100000,
        "countsTowardPr": false
      },
      "remote": {
        "status": "available",
        "programLabel": "Digital Nomad Visa",
        "incomeFloorUsd": 2000,
        "countsTowardPr": false
      },
      "postgradBridge": {
        "status": "closed"
      },
      "vocational": {
        "status": "unknown"
      },
      "workingHoliday": {
        "status": "closed"
      }
    },
    "settlement": {
      "prFeasibility": "closed",
      "prLanguageCefr": "unknown",
      "citizenshipLanguageCefr": "unknown",
      "dualCitizenship": "restricted"
    },
    "spouseWorkRights": "no-work-or-no-dependents",
    "apostilleForVietnam": "non-member",
    "sources": [
      "https://www.immigration.gov.lk/",
      "https://eta.gov.lk/",
      "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41",
      "https://www.cbsl.gov.lk/",
      "https://www.vietcombank.com.vn/"
    ],
    "verifiedAt": "2026-12-25"
  },
  "Sweden": {
    "blogSlug": "sweden-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "available",
        "programLabel": "Work Permit (90% Median)",
        "incomeFloorUsd": 3265,
        "countsTowardPr": true
      },
      "unsponsored": {
        "status": "limited",
        "programLabel": "Job-Seeker (Master/PhD) / Self-Employment"
      },
      "remote": {
        "status": "closed"
      },
      "postgradBridge": {
        "status": "available",
        "programLabel": "Post-Study / Job-Seeker",
        "postStudyMonths": 9,
        "countsTowardPr": false
      },
      "vocational": {
        "status": "unknown"
      },
      "workingHoliday": {
        "status": "limited",
        "programLabel": "Working Holiday Visa"
      }
    },
    "settlement": {
      "prFeasibility": "clear",
      "prYearsStandard": 4,
      "prLanguageCefr": "unknown",
      "citizenshipYearsStandard": 8,
      "citizenshipLanguageCefr": "B1",
      "dualCitizenship": "allowed"
    },
    "spouseWorkRights": "open",
    "apostilleForVietnam": "accepted",
    "sources": [
      "https://www.migrationsverket.se/en.html"
    ],
    "verifiedAt": "2026-12-25"
  },
  "Switzerland": {
    "blogSlug": "switzerland-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "limited",
        "programLabel": "Permit L / B (8,500 Quota)",
        "countsTowardPr": true
      },
      "unsponsored": {
        "status": "limited",
        "programLabel": "Cantonal Self-Employment"
      },
      "remote": {
        "status": "closed"
      },
      "postgradBridge": {
        "status": "limited",
        "programLabel": "Student -> 6-Mo Job-Seeker L",
        "savingsFloorUsd": 24247,
        "postStudyMonths": 6
      },
      "vocational": {
        "status": "unknown"
      },
      "workingHoliday": {
        "status": "closed"
      }
    },
    "settlement": {
      "prFeasibility": "selective-or-quota",
      "prYearsStandard": 10,
      "prYearsFastTrack": 5,
      "prLanguageCefr": "unknown",
      "citizenshipYearsStandard": 10,
      "citizenshipYearsFastTrack": 5,
      "citizenshipLanguageCefr": "B1",
      "dualCitizenship": "allowed"
    },
    "spouseWorkRights": "conditional",
    "apostilleForVietnam": "accepted",
    "sources": [
      "https://www.sem.admin.ch/",
      "https://www.ch.ch/"
    ],
    "verifiedAt": "2026-12-25"
  },
  "Taiwan": {
    "blogSlug": "taiwan-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "available",
        "programLabel": "Work ARC / Points System",
        "incomeFloorUsd": 1452,
        "countsTowardPr": true
      },
      "unsponsored": {
        "status": "available",
        "programLabel": "Employment Gold Card",
        "incomeFloorUsd": 4843,
        "countsTowardPr": true
      },
      "remote": {
        "status": "limited",
        "programLabel": "Digital Nomad Visa",
        "incomeFloorUsd": 1667,
        "savingsFloorUsd": 10000,
        "countsTowardPr": false
      },
      "postgradBridge": {
        "status": "available",
        "programLabel": "2-Yr Post-Study + APRC Credit",
        "postStudyMonths": 24,
        "countsTowardPr": true
      },
      "vocational": {
        "status": "unknown"
      },
      "workingHoliday": {
        "status": "limited",
        "programLabel": "Working Holiday"
      }
    },
    "settlement": {
      "prFeasibility": "clear",
      "prYearsStandard": 5,
      "prYearsFastTrack": 3,
      "prLanguageCefr": "unknown",
      "citizenshipYearsStandard": 5,
      "citizenshipLanguageCefr": "unknown",
      "dualCitizenship": "restricted"
    },
    "spouseWorkRights": "conditional",
    "apostilleForVietnam": "unknown",
    "sources": [
      "https://goldcard.nat.gov.tw/"
    ],
    "verifiedAt": "2026-12-25"
  },
  "Tanzania": {
    "blogSlug": "tanzania-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "limited",
        "programLabel": "Work & Residence Permit Class B",
        "countsTowardPr": false
      },
      "unsponsored": {
        "status": "limited",
        "programLabel": "Class A Investor / Zanzibar C-11",
        "savingsFloorUsd": 100000,
        "countsTowardPr": false
      },
      "remote": {
        "status": "closed"
      },
      "postgradBridge": {
        "status": "closed"
      },
      "vocational": {
        "status": "unknown"
      },
      "workingHoliday": {
        "status": "closed"
      }
    },
    "settlement": {
      "prFeasibility": "closed",
      "prLanguageCefr": "none",
      "citizenshipYearsStandard": 7,
      "citizenshipLanguageCefr": "unknown",
      "dualCitizenship": "not-allowed"
    },
    "spouseWorkRights": "conditional",
    "apostilleForVietnam": "non-member",
    "sources": [
      "https://www.immigration.go.tz/",
      "https://eservices.immigration.go.tz/",
      "https://www.kazi.go.tz/",
      "https://www.tiseza.go.tz/",
      "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41"
    ],
    "verifiedAt": "2026-12-25"
  },
  "Thailand": {
    "blogSlug": "thailand-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "available",
        "programLabel": "Non-Immigrant B / BOI",
        "incomeFloorUsd": 733,
        "countsTowardPr": true
      },
      "unsponsored": {
        "status": "limited",
        "programLabel": "LTR (10-Yr BOI)",
        "incomeFloorUsd": 6667,
        "countsTowardPr": false
      },
      "remote": {
        "status": "available",
        "programLabel": "DTV (5-Yr Remote)",
        "savingsFloorUsd": 14657,
        "countsTowardPr": false
      },
      "postgradBridge": {
        "status": "unknown"
      },
      "vocational": {
        "status": "unknown"
      },
      "workingHoliday": {
        "status": "closed"
      }
    },
    "settlement": {
      "prFeasibility": "selective-or-quota",
      "prYearsStandard": 3,
      "prLanguageCefr": "unknown",
      "citizenshipYearsStandard": 8,
      "citizenshipLanguageCefr": "unknown",
      "dualCitizenship": "restricted"
    },
    "spouseWorkRights": "conditional",
    "apostilleForVietnam": "non-member",
    "sources": [
      "https://www.thaievisa.go.th/",
      "https://ltr.boi.go.th/"
    ],
    "verifiedAt": "2026-12-25"
  },
  "Timor-Leste": {
    "blogSlug": "timor-leste-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "available",
        "programLabel": "Work Visa (VTB) + SEFOPE",
        "countsTowardPr": true
      },
      "unsponsored": {
        "status": "available",
        "programLabel": "Business Class II / Investor",
        "countsTowardPr": true
      },
      "remote": {
        "status": "closed"
      },
      "postgradBridge": {
        "status": "closed"
      },
      "vocational": {
        "status": "unknown"
      },
      "workingHoliday": {
        "status": "closed"
      }
    },
    "settlement": {
      "prFeasibility": "clear",
      "prYearsStandard": 6,
      "prLanguageCefr": "none",
      "citizenshipYearsStandard": 10,
      "citizenshipLanguageCefr": "unknown",
      "dualCitizenship": "allowed"
    },
    "spouseWorkRights": "conditional",
    "apostilleForVietnam": "non-member",
    "sources": [
      "https://www.migracao.gov.tl/",
      "https://tradeinvest.tl/",
      "https://www.hcch.net/en/instruments/status-table/?cid=41",
      "https://moit.gov.vn/",
      "https://vietnamnet.vn/",
      "https://www.vietcombank.com.vn/",
      "https://www.xe.com/"
    ],
    "verifiedAt": "2026-12-25"
  },
  "Tonga": {
    "blogSlug": "tonga-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "available",
        "programLabel": "Employment Visa",
        "countsTowardPr": true
      },
      "unsponsored": {
        "status": "limited",
        "programLabel": "Business Visa",
        "countsTowardPr": true
      },
      "remote": {
        "status": "closed"
      },
      "postgradBridge": {
        "status": "closed",
        "countsTowardPr": false
      },
      "vocational": {
        "status": "unknown"
      },
      "workingHoliday": {
        "status": "closed"
      }
    },
    "settlement": {
      "prFeasibility": "selective-or-quota",
      "prLanguageCefr": "unknown",
      "citizenshipYearsStandard": 5,
      "citizenshipLanguageCefr": "unknown",
      "dualCitizenship": "allowed"
    },
    "spouseWorkRights": "conditional",
    "apostilleForVietnam": "accepted",
    "sources": [
      "https://www.revenue.gov.to/immigration-and-general-services",
      "https://www.investtonga.gov.to/",
      "https://www.tongaembassycn.gov.to/",
      "https://www.ago.gov.to/",
      "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41"
    ],
    "verifiedAt": "2026-12-25"
  },
  "Trinidad and Tobago": {
    "blogSlug": "trinidad-and-tobago-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "available",
        "programLabel": "Work Permit (TTBizLink)",
        "countsTowardPr": true
      },
      "unsponsored": {
        "status": "limited",
        "programLabel": "Sole Trader / Investor Permit",
        "countsTowardPr": true
      },
      "remote": {
        "status": "closed"
      },
      "postgradBridge": {
        "status": "closed",
        "countsTowardPr": false
      },
      "vocational": {
        "status": "unknown"
      },
      "workingHoliday": {
        "status": "closed"
      }
    },
    "settlement": {
      "prFeasibility": "selective-or-quota",
      "prYearsStandard": 5,
      "prLanguageCefr": "none",
      "citizenshipYearsStandard": 6,
      "citizenshipLanguageCefr": "none",
      "dualCitizenship": "restricted"
    },
    "spouseWorkRights": "conditional",
    "apostilleForVietnam": "accepted",
    "sources": [
      "https://homelandsecurity.gov.tt/divisions/immigrationdivision/evisa-online/",
      "https://evisa.ttservices.online/tt-evisa-entitlement-online-ui/",
      "https://nationalsecurity.gov.tt/wp-content/uploads/2026/04/Work-Permits-Updated-application-Guidelines-April-16-2026.pdf",
      "https://www.ttbizlink.gov.tt/",
      "https://www.ird.gov.tt/self-employed-sole-trader",
      "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41",
      "https://laws.gov.tt/"
    ],
    "verifiedAt": "2026-12-25"
  },
  "Tunisia": {
    "blogSlug": "tunisia-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "limited",
        "programLabel": "Contrat de Travail",
        "countsTowardPr": true
      },
      "unsponsored": {
        "status": "limited",
        "programLabel": "Startup Act / SUARL",
        "countsTowardPr": true
      },
      "remote": {
        "status": "closed"
      },
      "postgradBridge": {
        "status": "closed"
      },
      "vocational": {
        "status": "closed"
      },
      "workingHoliday": {
        "status": "closed"
      }
    },
    "settlement": {
      "prFeasibility": "selective-or-quota",
      "prYearsStandard": 5,
      "prLanguageCefr": "none",
      "citizenshipYearsStandard": 5,
      "citizenshipLanguageCefr": "unknown",
      "dualCitizenship": "allowed"
    },
    "spouseWorkRights": "conditional",
    "apostilleForVietnam": "accepted",
    "sources": [
      "https://www.diplomatie.gov.tn/",
      "https://www.emploi.gov.tn/",
      "https://startup.gov.tn/",
      "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41",
      "https://www.jurisitetunisie.com/tunisie/codes/nationalite/nationalite1000.htm",
      "https://www.jurisitetunisie.com/tunisie/codes/etrangers/etrangers1000.htm"
    ],
    "verifiedAt": "2026-12-25"
  },
  "Turkey": {
    "blogSlug": "turkey-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "available",
        "programLabel": "Çalışma İzni (Work Permit)",
        "incomeFloorUsd": 641,
        "countsTowardPr": true
      },
      "unsponsored": {
        "status": "limited",
        "programLabel": "Property Ikamet / CBI",
        "savingsFloorUsd": 200000,
        "countsTowardPr": true
      },
      "remote": {
        "status": "closed",
        "programLabel": "Digital Nomad (36 Countries Only)",
        "countsTowardPr": false
      },
      "postgradBridge": {
        "status": "limited",
        "programLabel": "Graduate Short-Term Permit (1 yr)",
        "postStudyMonths": 12,
        "countsTowardPr": false
      },
      "vocational": {
        "status": "unknown"
      },
      "workingHoliday": {
        "status": "closed"
      }
    },
    "settlement": {
      "prFeasibility": "clear",
      "prYearsStandard": 8,
      "prLanguageCefr": "none",
      "citizenshipYearsStandard": 5,
      "citizenshipYearsFastTrack": 3,
      "citizenshipLanguageCefr": "A2",
      "dualCitizenship": "allowed"
    },
    "spouseWorkRights": "conditional",
    "apostilleForVietnam": "accepted",
    "sources": [
      "https://evisa.gov.tr/en/",
      "https://www.goc.gov.tr/",
      "https://e-ikamet.goc.gov.tr/",
      "https://www.csgb.gov.tr/",
      "https://digitalnomads.goturkiye.com/",
      "https://www.hcch.net/"
    ],
    "verifiedAt": "2026-12-25"
  },
  "Uganda": {
    "blogSlug": "uganda-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "available",
        "programLabel": "Class G2 Work Permit",
        "countsTowardPr": true
      },
      "unsponsored": {
        "status": "limited",
        "programLabel": "Class D Business & Trade",
        "savingsFloorUsd": 100000,
        "countsTowardPr": true
      },
      "remote": {
        "status": "closed"
      },
      "postgradBridge": {
        "status": "closed"
      },
      "vocational": {
        "status": "unknown"
      },
      "workingHoliday": {
        "status": "closed"
      }
    },
    "settlement": {
      "prFeasibility": "selective-or-quota",
      "prYearsStandard": 10,
      "prYearsFastTrack": 3,
      "prLanguageCefr": "none",
      "citizenshipYearsStandard": 20,
      "citizenshipYearsFastTrack": 3,
      "citizenshipLanguageCefr": "unknown",
      "dualCitizenship": "allowed"
    },
    "spouseWorkRights": "conditional",
    "apostilleForVietnam": "non-member",
    "sources": [
      "https://visas.immigration.go.ug/",
      "https://www.immigration.go.ug/",
      "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41",
      "https://www.statehouseinvest.go.ug/",
      "https://www.nira.go.ug/"
    ],
    "verifiedAt": "2026-12-25"
  },
  "Ukraine": {
    "blogSlug": "ukraine-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "limited",
        "programLabel": "Type D-04 + Work Permit + TRP",
        "incomeFloorUsd": 192,
        "countsTowardPr": true
      },
      "unsponsored": {
        "status": "limited",
        "programLabel": "Investor PR ($100k) / IT Quota (5,000)",
        "savingsFloorUsd": 100000,
        "countsTowardPr": true
      },
      "remote": {
        "status": "closed"
      },
      "postgradBridge": {
        "status": "closed"
      },
      "vocational": {
        "status": "closed"
      },
      "workingHoliday": {
        "status": "closed"
      }
    },
    "settlement": {
      "prFeasibility": "selective-or-quota",
      "prYearsStandard": 5,
      "prLanguageCefr": "none",
      "citizenshipYearsStandard": 5,
      "citizenshipLanguageCefr": "B1",
      "dualCitizenship": "restricted"
    },
    "spouseWorkRights": "conditional",
    "apostilleForVietnam": "accepted",
    "sources": [
      "https://dmsu.gov.ua",
      "https://mfa.gov.ua",
      "https://evisa.mfa.gov.ua",
      "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41",
      "https://zakon.rada.gov.ua",
      "https://ukraineinvest.gov.ua",
      "https://minfin.com.ua"
    ],
    "verifiedAt": "2026-12-25"
  },
  "United Arab Emirates": {
    "blogSlug": "uae-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "available",
        "programLabel": "Work Visa / Green Visa",
        "countsTowardPr": false
      },
      "unsponsored": {
        "status": "limited",
        "programLabel": "Golden Visa / Job-Seeker",
        "countsTowardPr": false
      },
      "remote": {
        "status": "available",
        "programLabel": "Virtual Work Visa (1-Yr)",
        "incomeFloorUsd": 3500,
        "countsTowardPr": false
      },
      "postgradBridge": {
        "status": "limited",
        "programLabel": "Top-Grad Golden / Job-Seeker",
        "countsTowardPr": false
      },
      "vocational": {
        "status": "unknown"
      },
      "workingHoliday": {
        "status": "closed"
      }
    },
    "settlement": {
      "prFeasibility": "closed",
      "prLanguageCefr": "unknown",
      "citizenshipLanguageCefr": "unknown",
      "dualCitizenship": "restricted"
    },
    "spouseWorkRights": "conditional",
    "apostilleForVietnam": "non-member",
    "sources": [
      "https://u.ae/en/information-and-services/visa-and-emirates-id",
      "https://u.ae/en/information-and-services/visa-and-emirates-id/residence-visas/residence-visa-for-working-outside-the-uae",
      "https://www.mohre.gov.ae/",
      "https://icp.gov.ae/",
      "https://www.gdrfad.gov.ae/en"
    ],
    "verifiedAt": "2026-12-25"
  },
  "United Kingdom": {
    "blogSlug": "uk-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "available",
        "programLabel": "Skilled Worker",
        "incomeFloorUsd": 4442,
        "countsTowardPr": true
      },
      "unsponsored": {
        "status": "available",
        "programLabel": "Global Talent / HPI",
        "savingsFloorUsd": 1623,
        "countsTowardPr": true
      },
      "remote": {
        "status": "closed"
      },
      "postgradBridge": {
        "status": "available",
        "programLabel": "Graduate Visa",
        "postStudyMonths": 18,
        "countsTowardPr": false
      },
      "vocational": {
        "status": "unknown"
      },
      "workingHoliday": {
        "status": "limited",
        "programLabel": "Youth Mobility Scheme"
      }
    },
    "settlement": {
      "prFeasibility": "clear",
      "prYearsStandard": 5,
      "prYearsFastTrack": 3,
      "prLanguageCefr": "unknown",
      "citizenshipYearsStandard": 6,
      "citizenshipLanguageCefr": "unknown",
      "dualCitizenship": "allowed"
    },
    "spouseWorkRights": "open",
    "apostilleForVietnam": "accepted",
    "sources": [
      "https://www.gov.uk/browse/visas-immigration"
    ],
    "verifiedAt": "2026-12-25"
  },
  "United States": {
    "blogSlug": "us-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "limited",
        "programLabel": "H-1B (Wage-Weighted) / L-1",
        "countsTowardPr": false
      },
      "unsponsored": {
        "status": "limited",
        "programLabel": "EB-1A / EB-2 NIW / EB-5"
      },
      "remote": {
        "status": "closed"
      },
      "postgradBridge": {
        "status": "available",
        "programLabel": "F-1 -> OPT / STEM OPT",
        "postStudyMonths": 36,
        "countsTowardPr": false
      },
      "vocational": {
        "status": "unknown"
      },
      "workingHoliday": {
        "status": "closed"
      }
    },
    "settlement": {
      "prFeasibility": "selective-or-quota",
      "prLanguageCefr": "unknown",
      "citizenshipYearsStandard": 5,
      "citizenshipYearsFastTrack": 3,
      "citizenshipLanguageCefr": "unknown",
      "dualCitizenship": "allowed"
    },
    "spouseWorkRights": "conditional",
    "apostilleForVietnam": "accepted",
    "sources": [
      "https://www.uscis.gov/",
      "https://travel.state.gov/"
    ],
    "verifiedAt": "2026-12-25"
  },
  "Uruguay": {
    "blogSlug": "uruguay-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "available",
        "programLabel": "Residencia Legal (Medios de Vida)",
        "countsTowardPr": true
      },
      "unsponsored": {
        "status": "available",
        "programLabel": "Residencia Permanente / Rentista",
        "countsTowardPr": true
      },
      "remote": {
        "status": "available",
        "programLabel": "Digital Nomad (6+6m HIP)",
        "countsTowardPr": false
      },
      "postgradBridge": {
        "status": "limited",
        "programLabel": "Student Temp Residency",
        "countsTowardPr": false
      },
      "vocational": {
        "status": "unknown"
      },
      "workingHoliday": {
        "status": "limited",
        "programLabel": "Vacaciones y Trabajo"
      }
    },
    "settlement": {
      "prFeasibility": "clear",
      "prLanguageCefr": "none",
      "citizenshipYearsStandard": 5,
      "citizenshipYearsFastTrack": 3,
      "citizenshipLanguageCefr": "none",
      "dualCitizenship": "allowed"
    },
    "spouseWorkRights": "open",
    "apostilleForVietnam": "accepted",
    "sources": [
      "https://www.gub.uy/",
      "https://www.uruguayxxi.gub.uy/",
      "https://www.hcch.net/"
    ],
    "verifiedAt": "2026-12-25"
  },
  "Uzbekistan": {
    "blogSlug": "uzbekistan-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "available",
        "programLabel": "Type E Work Visa",
        "countsTowardPr": true
      },
      "unsponsored": {
        "status": "available",
        "programLabel": "IT Visa / Property Residency",
        "incomeFloorUsd": 2500,
        "savingsFloorUsd": 100000,
        "countsTowardPr": true
      },
      "remote": {
        "status": "limited",
        "programLabel": "IT Visa (3 yrs, IT Park)",
        "incomeFloorUsd": 2500,
        "countsTowardPr": false
      },
      "postgradBridge": {
        "status": "closed"
      },
      "vocational": {
        "status": "unknown"
      },
      "workingHoliday": {
        "status": "closed"
      }
    },
    "settlement": {
      "prFeasibility": "selective-or-quota",
      "prYearsStandard": 5,
      "prLanguageCefr": "none",
      "citizenshipYearsStandard": 5,
      "citizenshipLanguageCefr": "unknown",
      "dualCitizenship": "not-allowed"
    },
    "spouseWorkRights": "conditional",
    "apostilleForVietnam": "accepted",
    "sources": [
      "https://e-visa.gov.uz/",
      "https://my.gov.uz/",
      "https://it-park.uz/",
      "https://outsource.gov.uz/",
      "https://lex.uz/",
      "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41"
    ],
    "verifiedAt": "2026-12-25"
  },
  "Vanuatu": {
    "blogSlug": "vanuatu-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "limited",
        "programLabel": "Work Permit + Employee Visa",
        "countsTowardPr": true
      },
      "unsponsored": {
        "status": "available",
        "programLabel": "DSP / CIIP / Self-Funded Resident",
        "incomeFloorUsd": 2025,
        "savingsFloorUsd": 130000,
        "countsTowardPr": true
      },
      "remote": {
        "status": "closed"
      },
      "postgradBridge": {
        "status": "closed"
      },
      "vocational": {
        "status": "unknown"
      },
      "workingHoliday": {
        "status": "closed"
      }
    },
    "settlement": {
      "prFeasibility": "selective-or-quota",
      "prLanguageCefr": "unknown",
      "citizenshipYearsStandard": 10,
      "citizenshipLanguageCefr": "unknown",
      "dualCitizenship": "allowed"
    },
    "spouseWorkRights": "conditional",
    "apostilleForVietnam": "accepted",
    "sources": [
      "https://immigration.gov.vu/",
      "https://vancitizenship.gov.vu/",
      "https://dol.gov.vu/",
      "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41",
      "https://www.consilium.europa.eu/"
    ],
    "verifiedAt": "2026-12-25"
  },
  "Zambia": {
    "blogSlug": "zambia-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "available",
        "programLabel": "Employment Permit",
        "countsTowardPr": true
      },
      "unsponsored": {
        "status": "limited",
        "programLabel": "Investor Permit",
        "savingsFloorUsd": 150000,
        "countsTowardPr": true
      },
      "remote": {
        "status": "closed"
      },
      "postgradBridge": {
        "status": "closed",
        "countsTowardPr": false
      },
      "vocational": {
        "status": "closed"
      },
      "workingHoliday": {
        "status": "closed"
      }
    },
    "settlement": {
      "prFeasibility": "clear",
      "prYearsStandard": 10,
      "prYearsFastTrack": 3,
      "prLanguageCefr": "none",
      "citizenshipYearsStandard": 10,
      "citizenshipYearsFastTrack": 5,
      "citizenshipLanguageCefr": "unknown",
      "dualCitizenship": "allowed"
    },
    "spouseWorkRights": "conditional",
    "apostilleForVietnam": "non-member",
    "sources": [
      "https://www.zambiaimmigration.gov.zm/",
      "https://eservices.zambiaimmigration.gov.zm/",
      "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41",
      "https://www.parliament.gov.zm/"
    ],
    "verifiedAt": "2026-12-25"
  },
  "Zimbabwe": {
    "blogSlug": "zimbabwe-visas-for-young-people",
    "routes": {
      "sponsored": {
        "status": "available",
        "programLabel": "Temporary Employment Permit (TEP)",
        "countsTowardPr": true
      },
      "unsponsored": {
        "status": "limited",
        "programLabel": "Investor Residence Permit (ZIDA)",
        "savingsFloorUsd": 100000,
        "countsTowardPr": true
      },
      "remote": {
        "status": "closed"
      },
      "postgradBridge": {
        "status": "closed",
        "countsTowardPr": false
      },
      "vocational": {
        "status": "closed"
      },
      "workingHoliday": {
        "status": "closed"
      }
    },
    "settlement": {
      "prFeasibility": "selective-or-quota",
      "prYearsStandard": 5,
      "prLanguageCefr": "none",
      "citizenshipYearsStandard": 10,
      "citizenshipLanguageCefr": "unknown",
      "dualCitizenship": "not-allowed"
    },
    "spouseWorkRights": "conditional",
    "apostilleForVietnam": "non-member",
    "sources": [
      "https://www.evisa.gov.zw/",
      "https://www.zimimmigration.gov.zw/",
      "https://www.epermits.zimimmigration.gov.zw/",
      "https://zidainvest.com/",
      "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41",
      "https://zimparis.gov.zw/"
    ],
    "verifiedAt": "2026-12-25"
  },
  Tajikistan: {
    blogSlug: "tajikistan-visas-for-young-people",
    routes: {
      sponsored: {
        status: "limited",
        programLabel: "Type M Work Visa",
        countsTowardPr: true,
      },
      unsponsored: {
        status: "limited",
        programLabel: "Type C Investor Visa",
      },
      remote: {
        status: "closed",
      },
      postgradBridge: {
        status: "closed",
        countsTowardPr: false,
      },
      vocational: {
        status: "closed",
      },
      workingHoliday: {
        status: "closed",
      },
    },
    settlement: {
      prFeasibility: "selective-or-quota",
      prYearsStandard: 5,
      prLanguageCefr: "unknown",
      citizenshipYearsStandard: 5,
      citizenshipLanguageCefr: "unknown",
      dualCitizenship: "not-allowed",
    },
    spouseWorkRights: "conditional",
    apostilleForVietnam: "accepted",
    sources: ["https://www.evisa.tj", "https://www.visa.gov.tj", "https://mfa.tj", "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41"],
    verifiedAt: "2026-12-26",
  },
  Suriname: {
    blogSlug: "suriname-visas-for-young-people",
    routes: {
      sponsored: {
        status: "limited",
        programLabel: "Work Permit + MKV",
        countsTowardPr: true,
      },
      unsponsored: {
        status: "limited",
        programLabel: "KKF Business / N.V. Formation",
      },
      remote: {
        status: "closed",
      },
      postgradBridge: {
        status: "closed",
        countsTowardPr: false,
      },
      vocational: {
        status: "closed",
      },
      workingHoliday: {
        status: "closed",
      },
    },
    settlement: {
      prFeasibility: "clear",
      prYearsStandard: 5,
      prLanguageCefr: "none",
      citizenshipYearsStandard: 5,
      citizenshipLanguageCefr: "unknown",
      dualCitizenship: "not-allowed",
    },
    spouseWorkRights: "conditional",
    apostilleForVietnam: "accepted",
    sources: ["https://suriname.vfsevisa.com/", "https://icf.sr/", "https://gov.sr/", "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41"],
    verifiedAt: "2026-12-26",
  },
  Cuba: {
    blogSlug: "cuba-visas-for-young-people",
    routes: {
      sponsored: {
        status: "limited",
        programLabel: "D-1 Work Visa",
        countsTowardPr: false,
      },
      unsponsored: {
        status: "closed",
      },
      remote: {
        status: "closed",
      },
      postgradBridge: {
        status: "closed",
        countsTowardPr: false,
      },
      vocational: {
        status: "closed",
      },
      workingHoliday: {
        status: "closed",
      },
    },
    settlement: {
      prFeasibility: "selective-or-quota",
      prYearsStandard: 5,
      prLanguageCefr: "unknown",
      citizenshipYearsStandard: 5,
      citizenshipLanguageCefr: "unknown",
      dualCitizenship: "restricted",
    },
    spouseWorkRights: "conditional",
    apostilleForVietnam: "non-member",
    sources: ["https://cubaminrex.cu/", "https://evisacuba.cu/", "https://dviajeros.mitrans.gob.cu/", "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41"],
    verifiedAt: "2026-12-26",
  },
  Guyana: {
    blogSlug: "guyana-visas-for-young-people",
    routes: {
      sponsored: {
        status: "available",
        programLabel: "Work Permit / Employment Visa",
        countsTowardPr: true,
      },
      unsponsored: {
        status: "limited",
        programLabel: "GO-Invest Business / Investor Permit",
        countsTowardPr: true,
      },
      remote: {
        status: "closed",
      },
      postgradBridge: {
        status: "closed",
        countsTowardPr: false,
      },
      vocational: {
        status: "unknown",
      },
      workingHoliday: {
        status: "closed",
      },
    },
    settlement: {
      prFeasibility: "selective-or-quota",
      prLanguageCefr: "none",
      citizenshipYearsStandard: 5,
      citizenshipLanguageCefr: "none",
      dualCitizenship: "restricted",
    },
    spouseWorkRights: "conditional",
    apostilleForVietnam: "accepted",
    sources: ["https://www.minfor.gov.gy/", "https://moha.gov.gy/", "https://www.guyanaconsulatenewyork.org/", "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41", "https://www.bankofguyana.org.gy/", "https://parliament.gov.gy/"],
    verifiedAt: "2026-12-26",
  },
  Kosovo: {
    blogSlug: "kosovo-visas-for-young-people",
    routes: {
      sponsored: {
        status: "available",
        programLabel: "Temp. Residence (Work / MPB)",
        incomeFloorUsd: 535,
        countsTowardPr: true,
      },
      unsponsored: {
        status: "limited",
        programLabel: "Company Formation (Sh.P.K.)",
        countsTowardPr: true,
      },
      remote: {
        status: "closed",
      },
      postgradBridge: {
        status: "closed",
      },
      vocational: {
        status: "unknown",
      },
      workingHoliday: {
        status: "closed",
      },
    },
    settlement: {
      prFeasibility: "clear",
      prYearsStandard: 5,
      prLanguageCefr: "unknown",
      citizenshipYearsStandard: 5,
      citizenshipLanguageCefr: "unknown",
      dualCitizenship: "allowed",
    },
    spouseWorkRights: "conditional",
    apostilleForVietnam: "unknown",
    sources: ["https://mpb.rks-gov.net/", "https://www.mfa-ks.net/", "https://gzk.rks-gov.net/", "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41"],
    verifiedAt: "2026-12-26",
  },
  Mozambique: {
    blogSlug: "mozambique-visas-for-young-people",
    routes: {
      sponsored: {
        status: "available",
        programLabel: "Work Visa + DIRE (MITESS Quota)",
        countsTowardPr: true,
      },
      unsponsored: {
        status: "limited",
        programLabel: "Investor Visa (APIEX, Law 8/2023)",
        countsTowardPr: true,
      },
      remote: {
        status: "closed",
      },
      postgradBridge: {
        status: "closed",
        countsTowardPr: false,
      },
      vocational: {
        status: "unknown",
      },
      workingHoliday: {
        status: "closed",
      },
    },
    settlement: {
      prFeasibility: "clear",
      prYearsStandard: 10,
      prLanguageCefr: "unknown",
      citizenshipYearsStandard: 10,
      citizenshipLanguageCefr: "unknown",
      dualCitizenship: "not-allowed",
    },
    spouseWorkRights: "conditional",
    apostilleForVietnam: "non-member",
    sources: ["https://evisa.gov.mz", "https://www.apiex.gov.mz", "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41", "https://www.constituteproject.org/constitution/Mozambique_2007", "https://www.refworld.org/"],
    verifiedAt: "2026-12-26",
  },
  Myanmar: {
    blogSlug: "myanmar-visas-for-young-people",
    routes: {
      sponsored: {
        status: "limited",
        programLabel: "Business Visa + eStay Permit (3/6/12m)",
        countsTowardPr: true,
      },
      unsponsored: {
        status: "limited",
        programLabel: "DICA MyCO Company / MIC Investor",
        countsTowardPr: true,
      },
      remote: {
        status: "closed",
      },
      postgradBridge: {
        status: "closed",
        countsTowardPr: false,
      },
      vocational: {
        status: "unknown",
      },
      workingHoliday: {
        status: "closed",
      },
    },
    settlement: {
      prFeasibility: "selective-or-quota",
      prYearsStandard: 3,
      prLanguageCefr: "none",
      citizenshipLanguageCefr: "unknown",
      dualCitizenship: "not-allowed",
    },
    spouseWorkRights: "no-work-or-no-dependents",
    apostilleForVietnam: "non-member",
    sources: ["https://evisa.moip.gov.mm/", "https://estay.moip.gov.mm/", "https://www.mip.gov.mm/", "https://www.mofa.gov.mm/", "https://movas.dica.gov.mm/", "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41", "https://www.mpa.gov.mm/", "https://www.vietcombank.com.vn/"],
    verifiedAt: "2026-12-26",
  },
  Cameroon: {
    blogSlug: "cameroon-visas-for-young-people",
    routes: {
      sponsored: {
        status: "available",
        programLabel: "MINEFOP Contract Endorsement + Carte de Séjour",
        countsTowardPr: true,
      },
      unsponsored: {
        status: "limited",
        programLabel: "CFCE Company Setup + Independent Carte de Séjour",
        countsTowardPr: true,
      },
      remote: {
        status: "closed",
      },
      postgradBridge: {
        status: "closed",
        countsTowardPr: false,
      },
      vocational: {
        status: "unknown",
      },
      workingHoliday: {
        status: "closed",
      },
    },
    settlement: {
      prFeasibility: "clear",
      prYearsStandard: 6,
      prLanguageCefr: "none",
      citizenshipYearsStandard: 5,
      citizenshipLanguageCefr: "unknown",
      dualCitizenship: "not-allowed",
    },
    spouseWorkRights: "conditional",
    apostilleForVietnam: "non-member",
    sources: ["https://www.evisacam.cm/", "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41", "https://wwwnc.cdc.gov/travel/destinations/traveler/none/cameroon", "https://www.prc.cm/", "https://www.ilo.org/", "https://www.refworld.org/"],
    verifiedAt: "2026-12-26",
  },
  "Côte d'Ivoire": {
    blogSlug: "cote-divoire-visas-for-young-people",
    routes: {
      sponsored: {
        status: "available",
        programLabel: "AEJ Work Permit + 5-Yr Resident Card",
        countsTowardPr: true,
      },
      unsponsored: {
        status: "limited",
        programLabel: "CEPICI Company (SARL / SASU)",
        countsTowardPr: true,
      },
      remote: {
        status: "closed",
      },
      postgradBridge: {
        status: "closed",
        countsTowardPr: false,
      },
      vocational: {
        status: "unknown",
      },
      workingHoliday: {
        status: "closed",
      },
    },
    settlement: {
      prFeasibility: "clear",
      prYearsStandard: 5,
      prLanguageCefr: "none",
      citizenshipYearsStandard: 5,
      citizenshipYearsFastTrack: 2,
      citizenshipLanguageCefr: "unknown",
      dualCitizenship: "restricted",
    },
    spouseWorkRights: "conditional",
    apostilleForVietnam: "non-member",
    sources: ["https://snedai.com/", "https://www.oneci.ci/", "https://cepici.ci/", "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41", "https://servicepublic.gouv.ci/"],
    verifiedAt: "2026-12-26",
  },
  Angola: {
    blogSlug: "angola-visas-for-young-people",
    routes: {
      sponsored: {
        status: "available",
        programLabel: "Work Visa (Visto de Trabalho)",
        countsTowardPr: true,
      },
      unsponsored: {
        status: "limited",
        programLabel: "Investor Visa (Visto de Investidor / AIPEX)",
      },
      remote: {
        status: "closed",
      },
      postgradBridge: {
        status: "closed",
        countsTowardPr: false,
      },
      vocational: {
        status: "closed",
      },
      workingHoliday: {
        status: "closed",
      },
    },
    settlement: {
      prFeasibility: "selective-or-quota",
      prYearsStandard: 10,
      prLanguageCefr: "none",
      citizenshipYearsStandard: 10,
      citizenshipLanguageCefr: "unknown",
      dualCitizenship: "allowed",
    },
    spouseWorkRights: "conditional",
    apostilleForVietnam: "non-member",
    sources: ["https://evisa.ao/", "https://www.sme.gov.ao/", "https://mirex.gov.ao/", "https://www.aipex.gov.ao/", "https://www.maptss.gov.ao/", "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41"],
    verifiedAt: "2026-12-26",
  },
  Benin: {
    blogSlug: "benin-visas-for-young-people",
    routes: {
      sponsored: {
        status: "available",
        programLabel: "DGT Work Permit + DEI Resident Card",
        countsTowardPr: true,
      },
      unsponsored: {
        status: "limited",
        programLabel: "APIEx Company / ZES Investor Card",
        countsTowardPr: true,
      },
      remote: {
        status: "closed",
      },
      postgradBridge: {
        status: "closed",
      },
      vocational: {
        status: "unknown",
      },
      workingHoliday: {
        status: "closed",
      },
    },
    settlement: {
      prFeasibility: "clear",
      prYearsStandard: 9,
      prLanguageCefr: "none",
      citizenshipYearsStandard: 5,
      citizenshipLanguageCefr: "unknown",
      dualCitizenship: "allowed",
    },
    spouseWorkRights: "conditional",
    apostilleForVietnam: "non-member",
    sources: ["https://evisa.bj/", "https://service-public.bj/", "https://service-public.bj/public/services/service/PS00409", "https://sgg.gouv.bj/", "https://justice.bj/", "https://monentreprise.bj/", "https://anip.bj/", "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41"],
    verifiedAt: "2026-12-26",
  },
  Togo: {
    blogSlug: "togo-visas-for-young-people",
    routes: {
      sponsored: {
        status: "available",
        programLabel: "DGT Work Permit + Carte de séjour",
        countsTowardPr: true,
      },
      unsponsored: {
        status: "limited",
        programLabel: "CFE Company (SARL / SARLU)",
        countsTowardPr: true,
      },
      remote: {
        status: "closed",
      },
      postgradBridge: {
        status: "closed",
      },
      vocational: {
        status: "unknown",
      },
      workingHoliday: {
        status: "closed",
      },
    },
    settlement: {
      prFeasibility: "clear",
      prYearsStandard: 3,
      prLanguageCefr: "none",
      citizenshipYearsStandard: 5,
      citizenshipLanguageCefr: "unknown",
      dualCitizenship: "not-allowed",
    },
    spouseWorkRights: "conditional",
    apostilleForVietnam: "non-member",
    sources: ["https://voyage.gouv.tg/", "https://service-public.gouv.tg/", "https://dgdn.gouv.tg/", "https://cfetogo.tg/", "https://investirautogo.tg/", "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41"],
    verifiedAt: "2026-12-26",
  },
  'The Gambia': {
    blogSlug: "the-gambia-visas-for-young-people",
    routes: {
      sponsored: {
        status: "available",
        programLabel: "Residential Permit B (Expatriate Quota)",
        countsTowardPr: false,
      },
      unsponsored: {
        status: "limited",
        programLabel: "Business / GIEPA SIC ($250k)",
        countsTowardPr: false,
      },
      remote: {
        status: "closed",
      },
      postgradBridge: {
        status: "closed",
        countsTowardPr: false,
      },
      vocational: {
        status: "unknown",
      },
      workingHoliday: {
        status: "closed",
      },
    },
    settlement: {
      prFeasibility: "closed",
      prLanguageCefr: "none",
      citizenshipYearsStandard: 15,
      citizenshipYearsFastTrack: 7,
      citizenshipLanguageCefr: "unknown",
      dualCitizenship: "restricted",
    },
    spouseWorkRights: "conditional",
    apostilleForVietnam: "non-member",
    sources: ["https://gambia.gov.gm/", "https://gra.gm/", "https://www.giepa.gm/", "https://assembly.gm/", "https://gambiahc.org.uk/consular-services/visa-application/", "https://www.cbg.gm/", "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41"],
    verifiedAt: "2026-12-26",
  },
  Malawi: {
    blogSlug: "malawi-visas-for-young-people",
    routes: {
      sponsored: {
        status: "available",
        programLabel: "Temporary Employment Permit (TEP)",
        countsTowardPr: true,
      },
      unsponsored: {
        status: "available",
        programLabel: "Business Residence Permit (BRP)",
        savingsFloorUsd: 50000,
        countsTowardPr: true,
      },
      remote: {
        status: "closed",
      },
      postgradBridge: {
        status: "closed",
        countsTowardPr: false,
      },
      vocational: {
        status: "unknown",
      },
      workingHoliday: {
        status: "closed",
      },
    },
    settlement: {
      prFeasibility: "selective-or-quota",
      prYearsStandard: 5,
      prLanguageCefr: "none",
      citizenshipYearsStandard: 7,
      citizenshipYearsFastTrack: 5,
      citizenshipLanguageCefr: "unknown",
      dualCitizenship: "restricted",
    },
    spouseWorkRights: "conditional",
    apostilleForVietnam: "accepted",
    sources: ["https://evisa.gov.mw/", "https://www.immigration.gov.mw/", "https://www.immigration.gov.mw/permits/temporary-employee-permit/", "https://www.immigration.gov.mw/permits/business-residence-permit/", "https://www.immigration.gov.mw/permits/permanent-residence-permit/", "https://www.immigration.gov.mw/permits/student-permit/", "https://epermit.gov.mw/", "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41", "https://www.rbm.mw/"],
    verifiedAt: "2026-12-26",
  },
  Djibouti: {
    blogSlug: "djibouti-visas-for-young-people",
    routes: {
      sponsored: {
        status: "available",
        programLabel: "ANEFIP / DPFZA Work Permit",
        countsTowardPr: false,
      },
      unsponsored: {
        status: "limited",
        programLabel: "Investor / Director (ANPI / DPFZA)",
        countsTowardPr: false,
      },
      remote: {
        status: "closed",
      },
      postgradBridge: {
        status: "closed",
        countsTowardPr: false,
      },
      vocational: {
        status: "unknown",
      },
      workingHoliday: {
        status: "closed",
      },
    },
    settlement: {
      prFeasibility: "closed",
      prLanguageCefr: "none",
      citizenshipYearsStandard: 10,
      citizenshipYearsFastTrack: 5,
      citizenshipLanguageCefr: "unknown",
      dualCitizenship: "allowed",
    },
    spouseWorkRights: "conditional",
    apostilleForVietnam: "non-member",
    sources: ["https://www.evisa.gouv.dj/", "https://www.journalofficiel.dj/texte-juridique/loi-n40-an-19-8eme-l-relative-aux-conditions-dentree-et-de-sejour-des-etrangers-en-republique-de-djibouti/", "https://www.journalofficiel.dj/", "https://www.dpfza.gov.dj/", "https://www.banque-centrale.dj/", "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41"],
    verifiedAt: "2026-12-26",
  },
  Gabon: {
    blogSlug: "gabon-visas-for-young-people",
    routes: {
      sponsored: {
        status: "available",
        programLabel: "Autorisation d’emploi + Carte de séjour",
        countsTowardPr: false,
      },
      unsponsored: {
        status: "limited",
        programLabel: "SARL (ANPI-Gabon) / 10B XAF PR",
        countsTowardPr: false,
      },
      remote: {
        status: "closed",
      },
      postgradBridge: {
        status: "closed",
        countsTowardPr: false,
      },
      vocational: {
        status: "unknown",
      },
      workingHoliday: {
        status: "closed",
      },
    },
    settlement: {
      prFeasibility: "selective-or-quota",
      prLanguageCefr: "none",
      citizenshipYearsStandard: 10,
      citizenshipYearsFastTrack: 6,
      citizenshipLanguageCefr: "unknown",
      dualCitizenship: "allowed",
    },
    spouseWorkRights: "conditional",
    apostilleForVietnam: "non-member",
    sources: ["https://evisa.dgdi.ga/", "https://edgdi.dgdi.ga/", "https://journal-officiel.ga/", "https://investingabon.ga/", "https://gni-anpigabon.com/", "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41"],
    verifiedAt: "2026-12-26",
  },
  Eswatini: {
    blogSlug: "eswatini-visas-for-young-people",
    routes: {
      sponsored: {
        status: "available",
        programLabel: "Temporary Residence Permit (Class A)",
        countsTowardPr: false,
      },
      unsponsored: {
        status: "limited",
        programLabel: "Director / Business TRP (EIPA) & Class I",
        countsTowardPr: false,
      },
      remote: {
        status: "closed",
      },
      postgradBridge: {
        status: "closed",
        countsTowardPr: false,
      },
      vocational: {
        status: "closed",
      },
      workingHoliday: {
        status: "closed",
      },
    },
    settlement: {
      prFeasibility: "closed",
      prLanguageCefr: "none",
      citizenshipYearsStandard: 5,
      citizenshipLanguageCefr: "unknown",
      dualCitizenship: "not-allowed",
    },
    spouseWorkRights: "conditional",
    apostilleForVietnam: "accepted",
    sources: ["https://www.gov.sz/index.php/services-sp-22242747/permits", "https://evisa.gov.sz/", "https://eswatinikualalumpur.org/", "https://investeswatini.org.sz/", "https://www.refworld.org/policy/legislation/natleggaz/swaz/1982/en/38072", "https://citizenshiprightsafrica.org/", "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41", "https://www.centralbank.org.sz/", "https://sbv.gov.vn/"],
    verifiedAt: "2026-12-26",
  },
  Lesotho: {
    blogSlug: "lesotho-visas-for-young-people",
    routes: {
      sponsored: {
        status: "available",
        programLabel: "Work Permit + 2-Yr Residence Permit",
        countsTowardPr: true,
      },
      unsponsored: {
        status: "limited",
        programLabel: "Business Permit (M2M Capital)",
        savingsFloorUsd: 112360,
        countsTowardPr: true,
      },
      remote: {
        status: "closed",
      },
      postgradBridge: {
        status: "closed",
        countsTowardPr: false,
      },
      vocational: {
        status: "closed",
      },
      workingHoliday: {
        status: "closed",
      },
    },
    settlement: {
      prFeasibility: "selective-or-quota",
      prLanguageCefr: "none",
      citizenshipYearsStandard: 5,
      citizenshipLanguageCefr: "unknown",
      dualCitizenship: "allowed",
    },
    spouseWorkRights: "conditional",
    apostilleForVietnam: "accepted",
    sources: ["https://www.homeaffairs.gov.ls/e-visa/", "https://www.homeaffairs.gov.ls/permits/", "https://www.homeaffairs.gov.ls/immigration/", "https://www.gov.ls/eservice/provision-of-work-permits/", "https://www.gov.ls/", "https://businessregistrations.gov.ls/", "https://www.obfc.org.ls/", "https://homeaffairslesotho.com/", "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41", "https://www.centralbank.org.ls/"],
    verifiedAt: "2026-12-26",
  },
  Kiribati: {
    blogSlug: "kiribati-visas-for-young-people",
    routes: {
      sponsored: {
        status: "available",
        programLabel: "Work Permit + Work Visa",
        countsTowardPr: true,
      },
      unsponsored: {
        status: "limited",
        programLabel: "Investment Visa (FIC)",
        countsTowardPr: true,
      },
      remote: {
        status: "closed",
      },
      postgradBridge: {
        status: "closed",
      },
      vocational: {
        status: "unknown",
      },
      workingHoliday: {
        status: "closed",
      },
    },
    settlement: {
      prFeasibility: "selective-or-quota",
      prYearsStandard: 7,
      prLanguageCefr: "unknown",
      citizenshipYearsStandard: 10,
      citizenshipLanguageCefr: "unknown",
      dualCitizenship: "not-allowed",
    },
    spouseWorkRights: "conditional",
    apostilleForVietnam: "accepted",
    sources: ["https://www.mfa.gov.ki/visa/", "https://www.mfa.gov.ki/immigration/", "https://www.mfai.gov.ki/", "https://immigration.mfai.gov.ki/", "https://kiribati.tradeportal.org/", "https://mtcic.gov.ki/", "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41", "https://www.paclii.org/", "https://natlex.ilo.org/", "https://www.rba.gov.au/", "https://www.vietcombank.com.vn/"],
    verifiedAt: "2026-12-26",
  },
  'Solomon Islands': {
    blogSlug: "solomon-islands-visas-for-young-people",
    routes: {
      sponsored: {
        status: "available",
        programLabel: "Work Permit + Working Resident Visa",
        countsTowardPr: true,
      },
      unsponsored: {
        status: "limited",
        programLabel: "Provisional / Established Investor (FIRC)",
        countsTowardPr: true,
      },
      remote: {
        status: "closed",
      },
      postgradBridge: {
        status: "closed",
        countsTowardPr: false,
      },
      vocational: {
        status: "closed",
      },
      workingHoliday: {
        status: "closed",
      },
    },
    settlement: {
      prFeasibility: "selective-or-quota",
      prYearsStandard: 5,
      prLanguageCefr: "none",
      citizenshipYearsStandard: 10,
      citizenshipLanguageCefr: "none",
      dualCitizenship: "allowed",
    },
    spouseWorkRights: "conditional",
    apostilleForVietnam: "non-member",
    sources: ["https://immigration.gov.sb", "https://immigration.gov.sb/working-resident-visa-long-term-employment", "https://commerce.gov.sb", "https://www.labour.gov.sb", "https://investsolomons.gov.sb", "https://parliament.gov.sb", "https://solomons.gov.sb", "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41", "https://www.cbsi.com.sb/"],
    verifiedAt: "2026-12-26",
  },
  Comoros: {
    blogSlug: "comoros-visas-for-young-people",
    routes: {
      sponsored: {
        status: "available",
        programLabel: "Carte spéciale de travailleur étranger + Carte de séjour",
        countsTowardPr: true,
      },
      unsponsored: {
        status: "limited",
        programLabel: "ANPI Company Setup (SARL) + Carte de séjour",
        countsTowardPr: true,
      },
      remote: {
        status: "closed",
      },
      postgradBridge: {
        status: "closed",
        countsTowardPr: false,
      },
      vocational: {
        status: "unknown",
      },
      workingHoliday: {
        status: "closed",
      },
    },
    settlement: {
      prFeasibility: "selective-or-quota",
      prLanguageCefr: "none",
      citizenshipYearsStandard: 10,
      citizenshipYearsFastTrack: 5,
      citizenshipLanguageCefr: "unknown",
      dualCitizenship: "restricted",
    },
    spouseWorkRights: "conditional",
    apostilleForVietnam: "non-member",
    sources: ["https://dgpsn.km/", "https://justice.gouv.km/", "https://www.investcomoros.net/", "https://www.banque-comores.km/", "https://natlex.ilo.org/", "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41", "https://www.diplomatie.gouv.fr/fr/conseils-aux-voyageurs/conseils-par-pays-destination/comores/", "https://www.vietcombank.com.vn/"],
    verifiedAt: "2026-12-26",
  },
  'Sao Tome and Principe': {
    blogSlug: "sao-tome-and-principe-visas-for-young-people",
    routes: {
      sponsored: {
        status: "available",
        programLabel: "Work Residence (Art. 35)",
        countsTowardPr: true,
      },
      unsponsored: {
        status: "available",
        programLabel: "Self-Employed (Art. 36) / CBI ($90k)",
        countsTowardPr: true,
      },
      remote: {
        status: "closed",
      },
      postgradBridge: {
        status: "closed",
        countsTowardPr: false,
      },
      vocational: {
        status: "unknown",
      },
      workingHoliday: {
        status: "closed",
      },
    },
    settlement: {
      prFeasibility: "clear",
      prYearsStandard: 5,
      prLanguageCefr: "unknown",
      citizenshipYearsStandard: 5,
      citizenshipYearsFastTrack: 3,
      citizenshipLanguageCefr: "unknown",
      dualCitizenship: "allowed",
    },
    spouseWorkRights: "conditional",
    apostilleForVietnam: "accepted",
    sources: ["https://www.smf.st/", "https://www.smf.st/evisa/", "http://www.smf.st/ecidadao/index.php", "https://www.stp.gov.st/", "https://www.rstp.st/", "https://www.bcstp.st/", "https://www.vietcombank.com.vn/", "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41"],
    verifiedAt: "2026-12-26",
  },
  'Guinea-Bissau': {
    blogSlug: "guinea-bissau-visas-for-young-people",
    routes: {
      sponsored: {
        status: "available",
        programLabel: "Work Visa + Cartão de Residência",
      },
      unsponsored: {
        status: "limited",
        programLabel: "CFE Company (OHADA SARL / SUARL)",
      },
      remote: {
        status: "closed",
      },
      postgradBridge: {
        status: "closed",
        countsTowardPr: false,
      },
      vocational: {
        status: "unknown",
      },
      workingHoliday: {
        status: "closed",
      },
    },
    settlement: {
      prFeasibility: "unknown",
      prLanguageCefr: "unknown",
      citizenshipYearsStandard: 6,
      citizenshipYearsFastTrack: 3,
      citizenshipLanguageCefr: "unknown",
      dualCitizenship: "allowed",
    },
    spouseWorkRights: "conditional",
    apostilleForVietnam: "non-member",
    sources: ["https://www.rgb-visa.com/", "https://www.cgrgba.gw/", "https://embaixadaguinebissau.pt/", "https://www.exteriores.gob.es/", "https://www.fao.org/faolex/results/details/en/c/LEX-FAOC247802/", "https://www.pgr.gw/", "https://www.mef.gw/", "https://citizenshiprightsafrica.org/", "https://www.refworld.org/", "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41", "https://www.bceao.int/", "https://www.vietcombank.com.vn/", "https://baochinhphu.vn/"],
    verifiedAt: "2026-12-26",
  },
  'Equatorial Guinea': {
    blogSlug: "equatorial-guinea-visas-for-young-people",
    routes: {
      sponsored: {
        status: "available",
        programLabel: "Permiso de Trabajo (Tipo A/B/C)",
        countsTowardPr: true,
      },
      unsponsored: {
        status: "limited",
        programLabel: "Cuenta Propia / Investor",
        countsTowardPr: true,
      },
      remote: {
        status: "closed",
      },
      postgradBridge: {
        status: "closed",
        countsTowardPr: false,
      },
      vocational: {
        status: "unknown",
      },
      workingHoliday: {
        status: "closed",
      },
    },
    settlement: {
      prFeasibility: "selective-or-quota",
      prYearsStandard: 20,
      prLanguageCefr: "none",
      citizenshipYearsFastTrack: 10,
      citizenshipLanguageCefr: "unknown",
      dualCitizenship: "not-allowed",
    },
    spouseWorkRights: "conditional",
    apostilleForVietnam: "non-member",
    sources: ["https://www.equatorialguinea-evisa.com/", "https://mintrabajo.gob.gq/avisos/leyes-y-decretos-leyes-generales-de-trabajo-en-la-republica-de-guinea-ecuatorial/", "https://www.refworld.org/legal/legislation/natlegbod/2010/es/150026", "https://citizenshiprightsafrica.org/wp-content/uploads/2016/06/Eq-Guinea-ley-3-de-14-de-julio-2011.pdf", "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41", "https://wwwnc.cdc.gov/travel/destinations/traveler/none/equatorial-guinea", "https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/eurofxref-graph-usd.en.html", "https://www.vietcombank.com.vn/"],
    verifiedAt: "2026-12-26",
  },
  'Sierra Leone': {
    blogSlug: "sierra-leone-visas-for-young-people",
    routes: {
      sponsored: {
        status: "available",
        programLabel: "Unified Work & Residence Permit",
        countsTowardPr: false,
      },
      unsponsored: {
        status: "limited",
        programLabel: "Investor Permit / Go-for-Growth",
        countsTowardPr: false,
      },
      remote: {
        status: "closed",
      },
      postgradBridge: {
        status: "closed",
      },
      vocational: {
        status: "unknown",
      },
      workingHoliday: {
        status: "closed",
      },
    },
    settlement: {
      prFeasibility: "selective-or-quota",
      prLanguageCefr: "none",
      citizenshipYearsStandard: 15,
      citizenshipLanguageCefr: "unknown",
      dualCitizenship: "allowed",
    },
    spouseWorkRights: "conditional",
    apostilleForVietnam: "non-member",
    sources: ["https://evisa.sl/", "https://slid.gov.sl/", "https://unifiedpermit.gov.sl/", "https://moelss.gov.sl/", "https://nra.gov.sl/", "https://sliepa.gov.sl/", "https://nib.gov.sl/", "https://www.moia.gov.sl/", "https://bsl.gov.sl/", "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41"],
    verifiedAt: "2026-12-26",
  },
  Liberia: {
    blogSlug: "liberia-visas-for-young-people",
    routes: {
      sponsored: {
        status: "available",
        programLabel: "Work Permit + LIS Resident Permit",
        countsTowardPr: false,
      },
      unsponsored: {
        status: "limited",
        programLabel: "NIC Investor / Self-Employed ($300k–$500k)",
        countsTowardPr: false,
      },
      remote: {
        status: "closed",
      },
      postgradBridge: {
        status: "closed",
        countsTowardPr: false,
      },
      vocational: {
        status: "closed",
      },
      workingHoliday: {
        status: "closed",
      },
    },
    settlement: {
      prFeasibility: "closed",
      prLanguageCefr: "none",
      citizenshipLanguageCefr: "unknown",
      dualCitizenship: "allowed",
    },
    spouseWorkRights: "conditional",
    apostilleForVietnam: "accepted",
    sources: ["https://lis.gov.lr/", "https://visaonarrival.lis.gov.lr/", "https://rp.lis.gov.lr/", "https://mol.gov.lr/", "https://www.mofa.gov.lr/", "https://nic.gov.lr/", "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41", "https://www.cbl.org.lr/", "https://www.vietcombank.com.vn/"],
    verifiedAt: "2026-12-26",
  },
  Mauritania: {
    blogSlug: "mauritania-visas-for-young-people",
    routes: {
      sponsored: {
        status: "available",
        programLabel: "Permis A (Décret 2022-022)",
        countsTowardPr: false,
      },
      unsponsored: {
        status: "limited",
        programLabel: "SARL / SUARL & Investment Code",
        countsTowardPr: false,
      },
      remote: {
        status: "closed",
      },
      postgradBridge: {
        status: "closed",
        countsTowardPr: false,
      },
      vocational: {
        status: "unknown",
      },
      workingHoliday: {
        status: "closed",
      },
    },
    settlement: {
      prFeasibility: "closed",
      prLanguageCefr: "none",
      citizenshipYearsStandard: 10,
      citizenshipYearsFastTrack: 5,
      citizenshipLanguageCefr: "unknown",
      dualCitizenship: "allowed",
    },
    spouseWorkRights: "conditional",
    apostilleForVietnam: "non-member",
    sources: ["https://anrpts.gov.mr/", "https://rokhsa.emploi.gov.mr/", "https://www.msgg.gov.mr/", "https://www.primature.gov.mr/", "https://www.ilo.org/", "https://citizenshiprightsafrica.org/", "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41", "https://www.bcm.mr/", "https://www.sbv.gov.vn/", "https://www.vietcombank.com.vn/"],
    verifiedAt: "2026-12-26",
  },
  'Marshall Islands': {
    blogSlug: "marshall-islands-visas-for-young-people",
    routes: {
      sponsored: {
        status: "available",
        programLabel: "Work Permit + E-1 Employment Visa",
        countsTowardPr: false,
      },
      unsponsored: {
        status: "limited",
        programLabel: "FIBL + B-1 Business / Investor Permit",
        countsTowardPr: false,
      },
      remote: {
        status: "closed",
      },
      postgradBridge: {
        status: "closed",
        countsTowardPr: false,
      },
      vocational: {
        status: "closed",
      },
      workingHoliday: {
        status: "closed",
      },
    },
    settlement: {
      prFeasibility: "closed",
      prLanguageCefr: "none",
      citizenshipYearsStandard: 10,
      citizenshipYearsFastTrack: 3,
      citizenshipLanguageCefr: "unknown",
      dualCitizenship: "not-allowed",
    },
    spouseWorkRights: "conditional",
    apostilleForVietnam: "accepted",
    sources: ["https://rmiimmigration.org/", "https://rmiimmigration.org/live-work-permits", "https://rmiimmigration.org/immigration-laws-policies", "https://rmiimmigration.org/download-forms", "https://www.rmiembassyus.org/", "https://rmiparliament.org/", "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41", "https://www.sbv.gov.vn/", "https://www.vietcombank.com.vn/"],
    verifiedAt: "2026-12-26",
  },
  Micronesia: {
    blogSlug: "micronesia-visas-for-young-people",
    routes: {
      sponsored: {
        status: "available",
        programLabel: "Alien Worker Permit (50/51 FSMC)",
        countsTowardPr: false,
      },
      unsponsored: {
        status: "limited",
        programLabel: "Foreign Investor Permit (32 FSMC)",
        countsTowardPr: false,
      },
      remote: {
        status: "closed",
      },
      postgradBridge: {
        status: "closed",
      },
      vocational: {
        status: "closed",
      },
      workingHoliday: {
        status: "closed",
      },
    },
    settlement: {
      prFeasibility: "closed",
      prLanguageCefr: "none",
      citizenshipLanguageCefr: "unknown",
      dualCitizenship: "allowed",
    },
    spouseWorkRights: "conditional",
    apostilleForVietnam: "non-member",
    sources: ["https://fsmembassy.fm/fsm-immigration-regulations/", "https://www.fsmlaw.org/fsm/code/title50/", "https://www.fsmlaw.org/fsm/code/title51/", "https://www.fsmlaw.org/fsm/code/title32/", "https://www.fsmlaw.org/fsm/code/title07/", "https://www.cfsm.gov.fm/", "https://gov.fm/", "https://www.state.gov/", "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41", "https://www.vietcombank.com.vn/"],
    verifiedAt: "2026-12-26",
  },
  Tuvalu: {
    blogSlug: "tuvalu-visas-for-young-people",
    routes: {
      sponsored: {
        status: "available",
        programLabel: "Permit to Enter and Reside (Employment)",
        countsTowardPr: false,
      },
      unsponsored: {
        status: "limited",
        programLabel: "FDI Approval + Business Permit",
        countsTowardPr: false,
      },
      remote: {
        status: "closed",
      },
      postgradBridge: {
        status: "closed",
        countsTowardPr: false,
      },
      vocational: {
        status: "closed",
      },
      workingHoliday: {
        status: "closed",
      },
    },
    settlement: {
      prFeasibility: "closed",
      prLanguageCefr: "none",
      citizenshipYearsStandard: 7,
      citizenshipLanguageCefr: "none",
      dualCitizenship: "allowed",
    },
    spouseWorkRights: "conditional",
    apostilleForVietnam: "non-member",
    sources: ["https://tuvalu-legislation.tv/cms/", "https://tuvalu-legislation.tv/cms/images/LEGISLATION/SUBORDINATE/2014/2014-0003/2014-0003_2.pdf", "https://finance.gov.tv/", "https://www.gov.uk/foreign-travel-advice/tuvalu/entry-requirements", "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41", "https://www.rba.gov.au/statistics/frequency/exchange-rates.html", "https://www.vietcombank.com.vn/"],
    verifiedAt: "2026-12-26",
  },
  'Republic of the Congo': {
    blogSlug: "republic-of-the-congo-visas-for-young-people",
    routes: {
      sponsored: {
        status: "available",
        programLabel: "ACPE Work Permit + Carte de Résident",
        countsTowardPr: true,
      },
      unsponsored: {
        status: "limited",
        programLabel: "ACPCE Company (OHADA SARL) + Investor Stay",
        countsTowardPr: true,
      },
      remote: {
        status: "closed",
      },
      postgradBridge: {
        status: "closed",
        countsTowardPr: false,
      },
      vocational: {
        status: "unknown",
      },
      workingHoliday: {
        status: "closed",
      },
    },
    settlement: {
      prFeasibility: "selective-or-quota",
      prYearsStandard: 10,
      prLanguageCefr: "none",
      citizenshipYearsStandard: 10,
      citizenshipYearsFastTrack: 5,
      citizenshipLanguageCefr: "unknown",
      dualCitizenship: "allowed",
    },
    spouseWorkRights: "conditional",
    apostilleForVietnam: "non-member",
    sources: ["https://interieur.gouv.cg/e-services", "https://www.gouvernement.cg/", "https://www.sgg.cg/", "https://www.acpe.cg/", "https://www.acpce.cg/", "https://www.ambacongofr.org/", "https://www.ambacongo-us.org/", "https://www.gov.uk/foreign-travel-advice/congo/entry-requirements", "https://www.diplomatie.gouv.fr/fr/conseils-aux-voyageurs/conseils-par-pays-destination/congo/", "https://wwwnc.cdc.gov/travel/destinations/traveler/none/congo", "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41", "https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/eurofxref-graph-usd.en.html", "https://www.vietcombank.com.vn/"],
    verifiedAt: "2026-12-26",
  },
  'Democratic Republic of the Congo': {
    blogSlug: "democratic-republic-of-the-congo-visas-for-young-people",
    routes: {
      sponsored: {
        status: "available",
        programLabel: "Carte de travail + VET",
        countsTowardPr: true,
      },
      unsponsored: {
        status: "limited",
        programLabel: "SARL (GUCE) / VEO / Spécial",
        countsTowardPr: true,
      },
      remote: {
        status: "closed",
      },
      postgradBridge: {
        status: "closed",
        countsTowardPr: false,
      },
      vocational: {
        status: "unknown",
      },
      workingHoliday: {
        status: "closed",
      },
    },
    settlement: {
      prFeasibility: "selective-or-quota",
      prYearsStandard: 15,
      prLanguageCefr: "none",
      citizenshipYearsStandard: 7,
      citizenshipLanguageCefr: "unknown",
      dualCitizenship: "not-allowed",
    },
    spouseWorkRights: "conditional",
    apostilleForVietnam: "non-member",
    sources: ["https://evisa.gouv.cd/", "https://www.dgm.cd/", "https://onem.cd/", "https://guichetunique.cd/", "https://www.anapi.cd/", "https://www.bcc.cd/", "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41", "https://wwwnc.cdc.gov/travel/destinations/traveler/none/democratic-republic-of-congo", "https://www.gov.uk/foreign-travel-advice/democratic-republic-of-the-congo", "https://www.droitcongolais.info/"],
    verifiedAt: "2026-12-26",
  },
  Guinea: {
    blogSlug: "guinea-visas-for-young-people",
    routes: {
      sponsored: {
        status: "available",
        programLabel: "AGUIPE Permis de Travail (Type A/B/C) + VLS",
        countsTowardPr: false,
      },
      unsponsored: {
        status: "limited",
        programLabel: "APIP SARL / Code des Investissements",
        countsTowardPr: true,
      },
      remote: {
        status: "closed",
      },
      postgradBridge: {
        status: "closed",
        countsTowardPr: false,
      },
      vocational: {
        status: "closed",
      },
      workingHoliday: {
        status: "closed",
      },
    },
    settlement: {
      prFeasibility: "selective-or-quota",
      prYearsStandard: 10,
      prLanguageCefr: "none",
      citizenshipYearsStandard: 5,
      citizenshipYearsFastTrack: 3,
      citizenshipLanguageCefr: "unknown",
      dualCitizenship: "allowed",
    },
    spouseWorkRights: "conditional",
    apostilleForVietnam: "non-member",
    sources: ["https://www.paf.gov.gn/visa", "https://service-public.gov.gn/", "https://apip.gov.gn/", "https://www.ilo.org/", "https://www.fao.org/", "https://www.refworld.org/", "https://citizenshiprightsafrica.org/", "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41", "https://www.bcrg-guinee.org/", "https://www.sbv.gov.vn/", "https://www.vietcombank.com.vn/"],
    verifiedAt: "2026-12-26",
  },
  'Burkina Faso': {
    blogSlug: "burkina-faso-visas-for-young-people",
    routes: {
      sponsored: {
        status: "available",
        programLabel: "Visaed Contract + ANPE Carte de travail",
        countsTowardPr: true,
      },
      unsponsored: {
        status: "limited",
        programLabel: "CEFORE SARL / Investment Code",
        countsTowardPr: true,
      },
      remote: {
        status: "closed",
      },
      postgradBridge: {
        status: "closed",
      },
      vocational: {
        status: "unknown",
      },
      workingHoliday: {
        status: "closed",
      },
    },
    settlement: {
      prFeasibility: "selective-or-quota",
      prYearsStandard: 5,
      prLanguageCefr: "none",
      citizenshipYearsStandard: 10,
      citizenshipYearsFastTrack: 5,
      citizenshipLanguageCefr: "unknown",
      dualCitizenship: "allowed",
    },
    spouseWorkRights: "conditional",
    apostilleForVietnam: "non-member",
    sources: ["https://www.visaburkina.bf/", "https://www.police.gov.bf/", "https://www.anpe.gov.bf/", "https://cartedetravail.anpe.gov.bf/", "https://www.an.bf/", "https://www.gouvernement.gov.bf/", "https://www.legiburkina.gov.bf/", "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41"],
    verifiedAt: "2026-12-26",
  },
  Burundi: {
    blogSlug: "burundi-visas-for-young-people",
    routes: {
      sponsored: {
        status: "available",
        programLabel: "Work Permit & Establishment Visa",
        countsTowardPr: true,
      },
      unsponsored: {
        status: "limited",
        programLabel: "Establishment Visa (Business / Investor)",
        savingsFloorUsd: 1500,
        countsTowardPr: true,
      },
      remote: {
        status: "closed",
      },
      postgradBridge: {
        status: "closed",
      },
      vocational: {
        status: "unknown",
      },
      workingHoliday: {
        status: "closed",
      },
    },
    settlement: {
      prFeasibility: "selective-or-quota",
      prLanguageCefr: "none",
      citizenshipYearsStandard: 10,
      citizenshipYearsFastTrack: 5,
      citizenshipLanguageCefr: "unknown",
      dualCitizenship: "allowed",
    },
    spouseWorkRights: "conditional",
    apostilleForVietnam: "accepted",
    sources: ["https://migration.gov.bi/", "https://isoko.gov.bi/", "https://investburundi.bi/", "https://www.presidence.gov.bi/", "https://www.finances.gov.bi/", "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41", "https://www.brb.bi/"],
    verifiedAt: "2026-12-26",
  },
  Nauru: {
    blogSlug: "nauru-visas-for-young-people",
    routes: {
      sponsored: {
        status: "available",
        programLabel: "Local Business / Public Service Employment Visa",
        countsTowardPr: false,
      },
      unsponsored: {
        status: "limited",
        programLabel: "Business Visa / ECRCP ($90k+)",
        savingsFloorUsd: 90000,
        countsTowardPr: false,
      },
      remote: {
        status: "closed",
      },
      postgradBridge: {
        status: "closed",
      },
      vocational: {
        status: "closed",
      },
      workingHoliday: {
        status: "closed",
      },
    },
    settlement: {
      prFeasibility: "closed",
      prLanguageCefr: "none",
      citizenshipLanguageCefr: "none",
      dualCitizenship: "allowed",
    },
    spouseWorkRights: "conditional",
    apostilleForVietnam: "non-member",
    sources: ["https://justice.gov.nr/", "https://ronlaw.gov.nr/", "https://nauru.gov.nr/", "https://www.ecrcp.gov.nr/", "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41", "https://www.rba.gov.au/statistics/frequency/exchange-rates.html", "https://www.vietcombank.com.vn/"],
    verifiedAt: "2026-12-26",
  },
  'New Caledonia': {
    blogSlug: "new-caledonia-visas-for-young-people",
    routes: {
      sponsored: {
        status: "limited",
        programLabel: "Salarié / Talent + DTEFP",
        incomeFloorUsd: 1516,
        countsTowardPr: true,
      },
      unsponsored: {
        status: "limited",
        programLabel: "Entrepreneur / Talent Invest",
        countsTowardPr: true,
      },
      remote: {
        status: "closed",
      },
      postgradBridge: {
        status: "limited",
        programLabel: "Étudiant + RECE (L.446-1)",
        postStudyMonths: 12,
        countsTowardPr: false,
      },
      vocational: {
        status: "unknown",
      },
      workingHoliday: {
        status: "closed",
      },
    },
    settlement: {
      prFeasibility: "clear",
      prYearsStandard: 5,
      prYearsFastTrack: 3,
      prLanguageCefr: "B1",
      citizenshipYearsStandard: 5,
      citizenshipYearsFastTrack: 2,
      citizenshipLanguageCefr: "B2",
      dualCitizenship: "allowed",
    },
    spouseWorkRights: "conditional",
    apostilleForVietnam: "accepted",
    sources: ["https://www.nouvelle-caledonie.gouv.fr/Demarches/Accueil-des-etrangers/Conditions-d-entree-des-etrangers-en-Nouvelle-Caledonie", "https://www.nouvelle-caledonie.gouv.fr/Demarches/Accueil-des-etrangers/Conditions-d-entree-des-etrangers-en-Nouvelle-Caledonie/Documents-necessaires-pour-un-long-sejour-plus-de-3-mois/Vous-etes-ressortissant-d-un-pays-qui-ne-fait-pas-partie-de-l-Union-europeenne", "https://service-public.nc/lien-utile/autorisation-de-travail-pour-les-etrangers", "https://demarches.gouv.nc/autorisation_travail_etranger", "https://france-visas.gouv.fr/", "https://www.legifrance.gouv.fr/", "https://www.service-public.fr/", "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41", "https://gouv.nc/actualites/22-11-2024/encourager-la-mobilite-regionale-des-jeunes-avec-le-programme-piirog-nc"],
    verifiedAt: "2026-12-26",
  },
  Greenland: {
    blogSlug: "greenland-visas-for-young-people",
    routes: {
      sponsored: {
        status: "available",
        programLabel: "Work Permit (GL1 / Fast Track GL5)",
        countsTowardPr: true,
      },
      unsponsored: {
        status: "closed",
      },
      remote: {
        status: "closed",
      },
      postgradBridge: {
        status: "closed",
      },
      vocational: {
        status: "closed",
      },
      workingHoliday: {
        status: "closed",
      },
    },
    settlement: {
      prFeasibility: "selective-or-quota",
      prYearsStandard: 7,
      prYearsFastTrack: 3,
      prLanguageCefr: "unknown",
      citizenshipYearsStandard: 9,
      citizenshipLanguageCefr: "unknown",
      dualCitizenship: "allowed",
    },
    spouseWorkRights: "conditional",
    apostilleForVietnam: "accepted",
    sources: ["https://www.nyidanmark.dk/en-GB/You-want-to-apply/The-Faroe-Islands-and-Greenland/Arbejde-i-Gr%C3%B8nland", "https://www.nyidanmark.dk/en-GB", "https://applyvisa.um.dk/", "https://uim.dk/", "https://www.retsinformation.dk/", "https://nalunaarutit.gl/", "https://suli.gl/", "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41"],
    verifiedAt: "2026-12-26",
  },
  'Puerto Rico': {
    blogSlug: "puerto-rico-visas-for-young-people",
    routes: {
      sponsored: {
        status: "limited",
        programLabel: "H-1B (Wage-Weighted) / L-1",
        countsTowardPr: false,
      },
      unsponsored: {
        status: "limited",
        programLabel: "EB-1A / EB-2 NIW / EB-5",
      },
      remote: {
        status: "closed",
      },
      postgradBridge: {
        status: "available",
        programLabel: "F-1 -> OPT / STEM OPT",
        postStudyMonths: 36,
        countsTowardPr: false,
      },
      vocational: {
        status: "unknown",
      },
      workingHoliday: {
        status: "closed",
      },
    },
    settlement: {
      prFeasibility: "selective-or-quota",
      prLanguageCefr: "unknown",
      citizenshipYearsStandard: 5,
      citizenshipYearsFastTrack: 3,
      citizenshipLanguageCefr: "unknown",
      dualCitizenship: "allowed",
    },
    spouseWorkRights: "conditional",
    apostilleForVietnam: "accepted",
    sources: ["https://www.uscis.gov/working-in-the-united-states", "https://www.uscis.gov/citizenship/learn-about-citizenship/citizenship-and-naturalization", "https://travel.state.gov/content/travel/en/us-visas/tourism-visit/visitor.html", "https://travel.state.gov/content/travel/en/legal/travel-legal-considerations/Relinquishing-US-Nationality/Dual-Nationality.html", "https://www.statedepartment.pr.gov/foreigners", "https://www.statedepartment.pr.gov/apostilles-and-certifications", "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41", "https://www.vietcombank.com.vn/"],
    verifiedAt: "2026-12-26",
  },
  Turkmenistan: {
    blogSlug: "turkmenistan-visas-for-young-people",
    routes: {
      sponsored: {
        status: "limited",
        programLabel: "WP Work Visa + Work Permit",
        countsTowardPr: false,
      },
      unsponsored: {
        status: "limited",
        programLabel: "IN Investment Visa",
        countsTowardPr: false,
      },
      remote: {
        status: "closed",
      },
      postgradBridge: {
        status: "closed",
        countsTowardPr: false,
      },
      vocational: {
        status: "closed",
      },
      workingHoliday: {
        status: "closed",
      },
    },
    settlement: {
      prFeasibility: "selective-or-quota",
      prLanguageCefr: "unknown",
      citizenshipYearsStandard: 5,
      citizenshipLanguageCefr: "unknown",
      dualCitizenship: "not-allowed",
    },
    spouseWorkRights: "conditional",
    apostilleForVietnam: "non-member",
    sources: ["https://migration.gov.tm/", "https://evisa.migration.gov.tm/", "https://www.mfa.gov.tm/", "https://turkmenistan.gov.tm/", "https://www.hcch.net/en/instruments/conventions/status-table/?cid=12", "https://www.cbt.tm/", "https://www.vietcombank.com.vn/"],
    verifiedAt: "2026-12-26",
  },
  Venezuela: {
    blogSlug: "venezuela-visas-for-young-people",
    routes: {
      sponsored: {
        status: "limited",
        programLabel: "Transeúnte Laboral (TR-L)",
        countsTowardPr: true,
      },
      unsponsored: {
        status: "limited",
        programLabel: "TR-I (Investor) / TR-RE (Rentista)",
        incomeFloorUsd: 1200,
        countsTowardPr: true,
      },
      remote: {
        status: "limited",
        programLabel: "No DN Visa (TR-RE $1,200/mo)",
        incomeFloorUsd: 1200,
        countsTowardPr: true,
      },
      postgradBridge: {
        status: "closed",
        countsTowardPr: false,
      },
      vocational: {
        status: "closed",
      },
      workingHoliday: {
        status: "closed",
      },
    },
    settlement: {
      prFeasibility: "selective-or-quota",
      prYearsStandard: 1,
      prLanguageCefr: "none",
      citizenshipYearsStandard: 10,
      citizenshipYearsFastTrack: 5,
      citizenshipLanguageCefr: "unknown",
      dualCitizenship: "allowed",
    },
    spouseWorkRights: "conditional",
    apostilleForVietnam: "accepted",
    sources: ["https://www.saime.gob.ve/", "https://www.saime.gob.ve/extranjeria-2-2/", "https://www.consuladodevenezuelaenmadrid.com/", "https://www.venezuela.or.jp/", "https://consulvenbilbao.org/", "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41", "https://www.bcv.org.ve/", "https://www.vietcombank.com.vn/", "https://ve.usembassy.gov/", "https://www.gov.uk/foreign-travel-advice/venezuela"],
    verifiedAt: "2026-12-26",
  },
  Haiti: {
    blogSlug: "haiti-visas-for-young-people",
    routes: {
      sponsored: {
        status: "limited",
        programLabel: "Permis d’emploi (MAST) + Permis de séjour",
        countsTowardPr: false,
      },
      unsponsored: {
        status: "limited",
        programLabel: "Permis de séjour (Investor / Independent)",
        countsTowardPr: false,
      },
      remote: {
        status: "closed",
      },
      postgradBridge: {
        status: "closed",
      },
      vocational: {
        status: "unknown",
      },
      workingHoliday: {
        status: "closed",
      },
    },
    settlement: {
      prFeasibility: "closed",
      prLanguageCefr: "none",
      citizenshipYearsStandard: 5,
      citizenshipYearsFastTrack: 2,
      citizenshipLanguageCefr: "unknown",
      dualCitizenship: "allowed",
    },
    spouseWorkRights: "conditional",
    apostilleForVietnam: "non-member",
    sources: ["https://immigration.mict.gouv.ht/informations-utiles/obtention-dun-permis-de-sejour-en-haiti/", "https://delidoc.gouv.ht/ikat/", "https://mjsp.gouv.ht/", "https://www.brh.ht/", "https://mef.gouv.ht/", "https://vietnamhaitiembassy.org/", "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41", "https://travel.state.gov/content/travel/en/international-travel/International-Travel-Country-Information-Pages/Haiti.html", "https://www.gov.uk/foreign-travel-advice/haiti/entry-requirements", "https://www.vietcombank.com.vn/"],
    verifiedAt: "2026-12-26",
  },
  Iran: {
    blogSlug: "iran-visas-for-young-people",
    routes: {
      sponsored: {
        status: "limited",
        programLabel: "Type F Work Visa + MCLS Permit",
        countsTowardPr: true,
      },
      unsponsored: {
        status: "limited",
        programLabel: "5-Yr Investor / Deposit Residency",
        savingsFloorUsd: 100000,
        countsTowardPr: true,
      },
      remote: {
        status: "closed",
      },
      postgradBridge: {
        status: "closed",
        countsTowardPr: false,
      },
      vocational: {
        status: "closed",
      },
      workingHoliday: {
        status: "closed",
      },
    },
    settlement: {
      prFeasibility: "selective-or-quota",
      prYearsStandard: 5,
      prLanguageCefr: "none",
      citizenshipYearsStandard: 5,
      citizenshipLanguageCefr: "unknown",
      dualCitizenship: "not-allowed",
    },
    spouseWorkRights: "conditional",
    apostilleForVietnam: "non-member",
    sources: ["https://evisa.mfa.ir/en/", "https://evisatraveller.mfa.ir/en/request/visa_types/", "https://vietnam.mfa.ir/", "https://en.mfa.ir/", "https://www.investiniran.ir/", "https://saorg.ir/", "https://www.cbi.ir/", "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41", "https://www.vietcombank.com.vn/", "https://www.gov.uk/foreign-travel-advice/iran"],
    verifiedAt: "2026-12-26",
  },
  Iraq: {
    blogSlug: "iraq-visas-for-young-people",
    routes: {
      sponsored: {
        status: "available",
        programLabel: "MOLSA Work Permit (Inst. 1/2026) / KRG",
        countsTowardPr: false,
      },
      unsponsored: {
        status: "limited",
        programLabel: "Investor Residence (Law 13/2006)",
        countsTowardPr: false,
      },
      remote: {
        status: "closed",
      },
      postgradBridge: {
        status: "closed",
      },
      vocational: {
        status: "unknown",
      },
      workingHoliday: {
        status: "closed",
      },
    },
    settlement: {
      prFeasibility: "closed",
      prLanguageCefr: "none",
      citizenshipYearsStandard: 10,
      citizenshipYearsFastTrack: 5,
      citizenshipLanguageCefr: "none",
      dualCitizenship: "allowed",
    },
    spouseWorkRights: "conditional",
    apostilleForVietnam: "non-member",
    sources: ["https://evisa.iq/", "https://eservice.evisa.iq/", "https://visit.gov.krd/", "https://gov.krd/", "https://molsa.gov.iq/", "https://investpromo.gov.iq/", "https://mofa.gov.iq/", "https://cbi.iq/", "https://www.vietcombank.com.vn/", "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41", "https://www.gov.uk/foreign-travel-advice/iraq", "https://travel.state.gov/content/travel/en/traveladvisories/traveladvisories/iraq-travel-advisory.html"],
    verifiedAt: "2026-12-26",
  },
  Syria: {
    blogSlug: "syria-visas-for-young-people",
    routes: {
      sponsored: {
        status: "limited",
        programLabel: "MoSAL Work Permit + Work Residence",
        countsTowardPr: false,
      },
      unsponsored: {
        status: "limited",
        programLabel: "Investor Residency (Decree 114/2025)",
        countsTowardPr: false,
      },
      remote: {
        status: "closed",
      },
      postgradBridge: {
        status: "closed",
      },
      vocational: {
        status: "closed",
      },
      workingHoliday: {
        status: "closed",
      },
    },
    settlement: {
      prFeasibility: "closed",
      prLanguageCefr: "none",
      citizenshipYearsStandard: 5,
      citizenshipYearsFastTrack: 2,
      citizenshipLanguageCefr: "unknown",
      dualCitizenship: "restricted",
    },
    spouseWorkRights: "conditional",
    apostilleForVietnam: "non-member",
    sources: ["https://mofaex.gov.sy/", "https://evisa.sy/", "https://sia.gov.sy/", "https://cb.gov.sy/", "https://www.refworld.org/legal/legislation/natlegbod/2023/147359", "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41", "https://www.mofa.gov.vn/", "https://www.vietcombank.com.vn/", "https://www.gov.uk/foreign-travel-advice/syria/entry-requirements", "https://travel.state.gov/"],
    verifiedAt: "2026-12-26",
  },
  Libya: {
    blogSlug: "libya-visas-for-young-people",
    routes: {
      sponsored: {
        status: "limited",
        programLabel: "Work Permit (Law 12/2010 & Wafed)",
        countsTowardPr: false,
      },
      unsponsored: {
        status: "limited",
        programLabel: "Investor Residency (Law 9/2010)",
        countsTowardPr: false,
      },
      remote: {
        status: "closed",
      },
      postgradBridge: {
        status: "closed",
      },
      vocational: {
        status: "unknown",
      },
      workingHoliday: {
        status: "closed",
      },
    },
    settlement: {
      prFeasibility: "closed",
      prLanguageCefr: "none",
      citizenshipYearsStandard: 10,
      citizenshipYearsFastTrack: 2,
      citizenshipLanguageCefr: "unknown",
      dualCitizenship: "restricted",
    },
    spouseWorkRights: "conditional",
    apostilleForVietnam: "non-member",
    sources: ["https://evisa.gov.ly/", "https://wafed.gov.ly/", "https://labour.gov.ly/", "https://ejraat.gov.ly/", "https://cbl.gov.ly/", "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41", "https://www.gov.uk/foreign-travel-advice/libya/entry-requirements", "https://security-legislation.ly/"],
    verifiedAt: "2026-12-26",
  },
  Afghanistan: {
    blogSlug: "afghanistan-visas-for-young-people",
    routes: {
      sponsored: {
        status: "limited",
        programLabel: "Work/Entry Visa + MoLSA Work Permit",
        countsTowardPr: false,
      },
      unsponsored: {
        status: "limited",
        programLabel: "ACBR Company / Business Visa",
        countsTowardPr: false,
      },
      remote: {
        status: "closed",
      },
      postgradBridge: {
        status: "closed",
        countsTowardPr: false,
      },
      vocational: {
        status: "unknown",
      },
      workingHoliday: {
        status: "closed",
      },
    },
    settlement: {
      prFeasibility: "closed",
      prLanguageCefr: "none",
      citizenshipYearsStandard: 5,
      citizenshipLanguageCefr: "unknown",
      dualCitizenship: "not-allowed",
    },
    spouseWorkRights: "no-work-or-no-dependents",
    apostilleForVietnam: "non-member",
    sources: ["https://mfa.gov.af/en/page/30209/", "http://econsulate.mfa.gov.af/", "https://afghanconsulate.ae/", "https://moci.gov.af/", "https://www.refworld.org/", "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41", "https://travel.state.gov/content/travel/en/traveladvisories/traveladvisories/afghanistan-travel-advisory.html", "https://www.gov.uk/foreign-travel-advice/afghanistan", "https://www.smartraveller.gov.au/destinations/asia/afghanistan", "https://mofa.gov.vn/", "https://www.dab.gov.af/", "https://www.vietcombank.com.vn/"],
    verifiedAt: "2026-12-26",
  },
  Yemen: {
    blogSlug: "yemen-visas-for-young-people",
    routes: {
      sponsored: {
        status: "limited",
        programLabel: "Work Permit (Tasreeh Amal) + Iqamah",
        countsTowardPr: false,
      },
      unsponsored: {
        status: "limited",
        programLabel: "Investor / Business Residence (GIA)",
        countsTowardPr: false,
      },
      remote: {
        status: "closed",
      },
      postgradBridge: {
        status: "closed",
      },
      vocational: {
        status: "closed",
      },
      workingHoliday: {
        status: "closed",
      },
    },
    settlement: {
      prFeasibility: "selective-or-quota",
      prLanguageCefr: "none",
      citizenshipYearsStandard: 10,
      citizenshipYearsFastTrack: 5,
      citizenshipLanguageCefr: "unknown",
      dualCitizenship: "not-allowed",
    },
    spouseWorkRights: "conditional",
    apostilleForVietnam: "non-member",
    sources: ["https://yemenevisa.org/", "https://mofa-ye.org/", "https://yemenembassy.my/", "https://www.yemenembassy.org/consuloraffairs/visa-services/", "https://www.yemenembassynl.org/consulate/yemen-entry-visa-request", "https://english.cby-ye.com/", "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41", "https://www.vietcombank.com.vn/", "https://www.refworld.org/", "https://www.ilo.org/"],
    verifiedAt: "2026-12-26",
  },
  Sudan: {
    blogSlug: "sudan-visas-for-young-people",
    routes: {
      sponsored: {
        status: "limited",
        programLabel: "Work Permit (MoL) + Residence (MoI)",
        countsTowardPr: false,
      },
      unsponsored: {
        status: "limited",
        programLabel: "Investor Residence (Act 2021, $250k)",
        countsTowardPr: false,
      },
      remote: {
        status: "closed",
      },
      postgradBridge: {
        status: "closed",
      },
      vocational: {
        status: "unknown",
      },
      workingHoliday: {
        status: "closed",
      },
    },
    settlement: {
      prFeasibility: "closed",
      prLanguageCefr: "none",
      citizenshipYearsStandard: 10,
      citizenshipYearsFastTrack: 2,
      citizenshipLanguageCefr: "unknown",
      dualCitizenship: "allowed",
    },
    spouseWorkRights: "conditional",
    apostilleForVietnam: "non-member",
    sources: ["https://www.moj.gov.sd/", "https://passports.gov.sd/", "https://www.sudanembassy.org/", "https://www.sudanembassy.org.uk/", "https://www.sudanembassy.nl/", "https://www.gov.uk/foreign-travel-advice/sudan/entry-requirements", "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41", "https://cbos.gov.sd/", "https://www.vietcombank.com.vn/"],
    verifiedAt: "2026-12-26",
  },
  'South Sudan': {
    blogSlug: "south-sudan-visas-for-young-people",
    routes: {
      sponsored: {
        status: "limited",
        programLabel: "MoL Work Permit (1 yr)",
        countsTowardPr: false,
      },
      unsponsored: {
        status: "limited",
        programLabel: "Investor (IPA 2009) / Individual WP",
        countsTowardPr: false,
      },
      remote: {
        status: "closed",
      },
      postgradBridge: {
        status: "closed",
        countsTowardPr: false,
      },
      vocational: {
        status: "unknown",
      },
      workingHoliday: {
        status: "closed",
      },
    },
    settlement: {
      prFeasibility: "closed",
      prLanguageCefr: "none",
      citizenshipYearsStandard: 10,
      citizenshipYearsFastTrack: 5,
      citizenshipLanguageCefr: "none",
      dualCitizenship: "allowed",
    },
    spouseWorkRights: "conditional",
    apostilleForVietnam: "non-member",
    sources: ["https://www.evisa.gov.ss/", "https://mofaic.gov.ss/visas", "https://mol.gov.ss/page/work-permit-applications", "https://workpermit.eservices.gov.ss/", "https://mojca.gov.ss/", "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41", "https://boss.gov.ss/"],
    verifiedAt: "2026-12-26",
  },
  Somalia: {
    blogSlug: "somalia-visas-for-young-people",
    routes: {
      sponsored: {
        status: "limited",
        programLabel: "Work Permit (MoLSA) + Stay Permit (ICA)",
        countsTowardPr: false,
      },
      unsponsored: {
        status: "limited",
        programLabel: "Investor Stay Permit (ICA / SOMINVEST)",
        countsTowardPr: false,
      },
      remote: {
        status: "closed",
      },
      postgradBridge: {
        status: "closed",
      },
      vocational: {
        status: "unknown",
      },
      workingHoliday: {
        status: "closed",
      },
    },
    settlement: {
      prFeasibility: "selective-or-quota",
      prLanguageCefr: "none",
      citizenshipYearsStandard: 7,
      citizenshipYearsFastTrack: 2,
      citizenshipLanguageCefr: "unknown",
      dualCitizenship: "restricted",
    },
    spouseWorkRights: "conditional",
    apostilleForVietnam: "non-member",
    sources: ["https://etas.gov.so/", "https://immigration.gov.so/", "https://somalia.gov.so/", "https://molsa.gov.so/", "https://invest.gov.so/", "https://centralbank.gov.so/", "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41", "https://www.vietcombank.com.vn/", "https://vnembassy-daressalaam.mofa.gov.vn/", "https://www.gov.uk/foreign-travel-advice/somalia/entry-requirements", "https://travel.state.gov/content/travel/en/traveladvisories/traveladvisories/somalia-travel-advisory.html", "https://www.smartraveller.gov.au/destinations/africa/somalia", "https://www.refworld.org/"],
    verifiedAt: "2026-12-26",
  },
  Chad: {
    blogSlug: "chad-visas-for-young-people",
    routes: {
      sponsored: {
        status: "limited",
        programLabel: "ONAPE Work Permit + Carte de Résident",
        countsTowardPr: false,
      },
      unsponsored: {
        status: "limited",
        programLabel: "ANIE SARL (100k XAF) / Investor Stay",
        countsTowardPr: false,
      },
      remote: {
        status: "closed",
      },
      postgradBridge: {
        status: "closed",
        countsTowardPr: false,
      },
      vocational: {
        status: "unknown",
      },
      workingHoliday: {
        status: "closed",
      },
    },
    settlement: {
      prFeasibility: "closed",
      prLanguageCefr: "none",
      citizenshipYearsStandard: 15,
      citizenshipLanguageCefr: "none",
      dualCitizenship: "allowed",
    },
    spouseWorkRights: "conditional",
    apostilleForVietnam: "non-member",
    sources: ["https://evisa.td/", "https://anats.td/", "https://onape.td/", "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41", "https://wwwnc.cdc.gov/travel/destinations/traveler/none/chad", "https://travel.state.gov/content/travel/en/international-travel/International-Travel-Country-Information-Pages/Chad.html", "https://www.gov.uk/foreign-travel-advice/chad", "https://www.refworld.org/", "https://www.ilo.org/", "https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/eurofxref-graph-usd.en.html", "https://www.vietcombank.com.vn/"],
    verifiedAt: "2026-12-26",
  },
  Mali: {
    blogSlug: "mali-visas-for-young-people",
    routes: {
      sponsored: {
        status: "available",
        programLabel: "DNT Work Permit + 5-Yr Carte de Résident",
        countsTowardPr: true,
      },
      unsponsored: {
        status: "limited",
        programLabel: "API-Mali SARL / SAS (OHADA)",
        countsTowardPr: true,
      },
      remote: {
        status: "closed",
      },
      postgradBridge: {
        status: "closed",
        countsTowardPr: false,
      },
      vocational: {
        status: "unknown",
      },
      workingHoliday: {
        status: "closed",
      },
    },
    settlement: {
      prFeasibility: "clear",
      prYearsStandard: 5,
      prLanguageCefr: "none",
      citizenshipYearsStandard: 10,
      citizenshipYearsFastTrack: 1,
      citizenshipLanguageCefr: "unknown",
      dualCitizenship: "allowed",
    },
    spouseWorkRights: "conditional",
    apostilleForVietnam: "non-member",
    sources: ["https://www.diplomatiemdc.gouv.ml/vitrine/", "https://police.gouv.ml/", "https://demarchesadministratives.gouv.ml/", "https://sgg-mali.ml/", "https://apimali.gov.ml/", "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41", "https://wwwnc.cdc.gov/travel/destinations/traveler/none/mali"],
    verifiedAt: "2026-12-26",
  },
  Niger: {
    blogSlug: "niger-visas-for-young-people",
    routes: {
      sponsored: {
        status: "available",
        programLabel: "ANPE Contract Visa (Art. 48) + Permis de séjour",
        countsTowardPr: false,
      },
      unsponsored: {
        status: "limited",
        programLabel: "MDE OHADA SARL / Investment Code (ANPIPS)",
        countsTowardPr: false,
      },
      remote: {
        status: "closed",
      },
      postgradBridge: {
        status: "closed",
        countsTowardPr: false,
      },
      vocational: {
        status: "closed",
      },
      workingHoliday: {
        status: "closed",
      },
    },
    settlement: {
      prFeasibility: "closed",
      prLanguageCefr: "none",
      citizenshipYearsStandard: 10,
      citizenshipYearsFastTrack: 3,
      citizenshipLanguageCefr: "none",
      dualCitizenship: "allowed",
    },
    spouseWorkRights: "conditional",
    apostilleForVietnam: "non-member",
    sources: ["https://mfpte.gouv.ne/wp-content/uploads/2025/09/Niger-Code-2012-du-travail.pdf", "https://anpe-niger.ne/", "https://mde.ne/", "https://anpips.ne/", "https://www.ambaniger-bruxelles.be/", "https://www.embassyofniger-usa.org/", "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41", "https://wwwnc.cdc.gov/travel/destinations/traveler/none/niger", "https://travel.state.gov/content/travel/en/traveladvisories/traveladvisories/niger-travel-advisory.html", "https://www.gov.uk/foreign-travel-advice/niger", "https://www.refworld.org/", "https://citizenshiprightsafrica.org/", "https://www.bceao.int/", "https://www.vietcombank.com.vn/"],
    verifiedAt: "2026-12-26",
  },
  'Central African Republic': {
    blogSlug: "central-african-republic-visas-for-young-people",
    routes: {
      sponsored: {
        status: "limited",
        programLabel: "Work Visa + Carte de Séjour (Loi 09.004)",
        countsTowardPr: false,
      },
      unsponsored: {
        status: "limited",
        programLabel: "OHADA Company (GUFE) + Carte de Commerçant",
        countsTowardPr: false,
      },
      remote: {
        status: "closed",
      },
      postgradBridge: {
        status: "closed",
        countsTowardPr: false,
      },
      vocational: {
        status: "unknown",
      },
      workingHoliday: {
        status: "closed",
      },
    },
    settlement: {
      prFeasibility: "closed",
      prLanguageCefr: "none",
      citizenshipYearsStandard: 5,
      citizenshipLanguageCefr: "unknown",
      dualCitizenship: "not-allowed",
    },
    spouseWorkRights: "conditional",
    apostilleForVietnam: "non-member",
    sources: ["https://paris.diplomatie.gouv.cf/", "https://www.ambassaderca.be/", "https://usrcaembassy.org/", "https://evisa-centrafrique.com/", "https://acfpe.net/", "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41", "https://citizenshiprightsafrica.org/", "https://www.refworld.org/", "https://wwwnc.cdc.gov/travel/destinations/traveler/none/central-african-republic", "https://travel.state.gov/content/travel/en/traveladvisories/traveladvisories/central-african-republic-travel-advisory.html", "https://www.gov.uk/foreign-travel-advice/central-african-republic", "https://www.diplomatie.gouv.fr/fr/conseils-aux-voyageurs/conseils-par-pays-destination/republique-centrafricaine/", "https://www.beac.int/", "https://www.vietcombank.com.vn/"],
    verifiedAt: "2026-12-26",
  },
  Eritrea: {
    blogSlug: "eritrea-visas-for-young-people",
    routes: {
      sponsored: {
        status: "limited",
        programLabel: "MoLHW Work Permit (Proc. 118/2001 & LN 80/2003)",
        countsTowardPr: false,
      },
      unsponsored: {
        status: "limited",
        programLabel: "Investor / Private Undertaking (Proc. 59/1994)",
        countsTowardPr: false,
      },
      remote: {
        status: "closed",
      },
      postgradBridge: {
        status: "closed",
        countsTowardPr: false,
      },
      vocational: {
        status: "unknown",
      },
      workingHoliday: {
        status: "closed",
      },
    },
    settlement: {
      prFeasibility: "closed",
      prLanguageCefr: "none",
      citizenshipYearsStandard: 20,
      citizenshipYearsFastTrack: 3,
      citizenshipLanguageCefr: "unknown",
      dualCitizenship: "not-allowed",
    },
    spouseWorkRights: "conditional",
    apostilleForVietnam: "non-member",
    sources: ["https://www.refworld.org/legal/legislation/natlegbod/1992/14094", "https://natlex.ilo.org/dyn/natlex2/r/natlex/show_country?p_i=31045", "https://natlex.ilo.org/dyn/natlex2/r/natlex/show_country?p_i=61291", "https://natlex.ilo.org/dyn/natlex2/r/natlex/show_country?p_i=91365", "https://ericon.org.au/visa/", "https://us.embassyeritrea.org/", "https://eritreaembassy-japan.org/", "https://www.hcch.net/en/instruments/conventions/status-table/?cid=12", "https://www.gov.uk/foreign-travel-advice/eritrea", "https://travel.state.gov/content/travel/en/international-travel/International-Travel-Country-Information-Pages/Eritrea.html", "https://shabait.com/", "https://www.vietcombank.com.vn/en-US/LCY/exchange-rate"],
    verifiedAt: "2026-12-26",
  },
  'North Korea': {
    blogSlug: "north-korea-visas-for-young-people",
    routes: {
      sponsored: {
        status: "limited",
        programLabel: "State / FIE Sponsor Visa (MFA)",
        countsTowardPr: false,
      },
      unsponsored: {
        status: "closed",
      },
      remote: {
        status: "closed",
      },
      postgradBridge: {
        status: "closed",
        countsTowardPr: false,
      },
      vocational: {
        status: "closed",
      },
      workingHoliday: {
        status: "closed",
      },
    },
    settlement: {
      prFeasibility: "closed",
      prLanguageCefr: "none",
      citizenshipLanguageCefr: "unknown",
      dualCitizenship: "restricted",
    },
    spouseWorkRights: "no-work-or-no-dependents",
    apostilleForVietnam: "non-member",
    sources: ["http://www.mfa.gov.kp/", "http://www.ryongnamsan.edu.kp/", "https://www.refworld.org/legal/legislation/natlegbod/2017/123164", "https://www.ecoi.net/en/document/1429994.html", "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41", "https://treasury.un.org/operationalrates/OperationalRates.php", "https://www.dailynk.com/", "https://mofa.gov.vn/", "https://www.vietcombank.com.vn/"],
    verifiedAt: "2026-12-26",
  },
  Palestine: {
    blogSlug: "palestine-visas-for-young-people",
    routes: {
      sponsored: {
        status: "limited",
        programLabel: "COGAT Permit + PA MoL Work Permit",
        countsTowardPr: false,
      },
      unsponsored: {
        status: "closed",
      },
      remote: {
        status: "closed",
      },
      postgradBridge: {
        status: "closed",
      },
      vocational: {
        status: "closed",
      },
      workingHoliday: {
        status: "closed",
      },
    },
    settlement: {
      prFeasibility: "closed",
      prLanguageCefr: "none",
      citizenshipLanguageCefr: "unknown",
      dualCitizenship: "unknown",
    },
    spouseWorkRights: "conditional",
    apostilleForVietnam: "non-member",
    sources: ["https://www.gov.il/en/departments/coordination-of-government-activities-in-the-territories", "https://www.gov.il/en/departments/policies/cogat-foreigners-procedure", "https://israel-entry.piba.gov.il/", "https://embassies.gov.il/hanoi/Pages/default.aspx", "https://www.mol.pna.ps", "https://www.moi.pna.ps", "https://www.pipa.ps", "https://www.pma.ps", "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41", "https://www.mofa.gov.vn/", "https://www.gov.uk/foreign-travel-advice/the-occupied-palestinian-territories", "https://travel.state.gov/content/travel/en/traveladvisories/traveladvisories/israel-west-bank-and-gaza-travel-advisory.html", "https://www.smartraveller.gov.au/destinations/middle-east/palestine"],
    verifiedAt: "2026-12-26",
  },
  'Vatican City': {
    blogSlug: "vatican-city-visas-for-young-people",
    routes: {
      sponsored: {
        status: "limited",
        programLabel: "Holy See / Governorate Appointment",
        countsTowardPr: false,
      },
      unsponsored: {
        status: "closed",
      },
      remote: {
        status: "closed",
      },
      postgradBridge: {
        status: "closed",
      },
      vocational: {
        status: "closed",
      },
      workingHoliday: {
        status: "closed",
      },
    },
    settlement: {
      prFeasibility: "closed",
      prLanguageCefr: "none",
      citizenshipLanguageCefr: "none",
      dualCitizenship: "allowed",
    },
    spouseWorkRights: "no-work-or-no-dependents",
    apostilleForVietnam: "non-member",
    sources: ["https://www.vaticanstate.va/phocadownload/leggi-decreti/Leggesullacittadinanzalresidenzaelaccesso.pdf", "https://vaticanstate.va/phocadownload/Legge-Fondamentale-dello-Stato-della-Citta-del-Vaticano-del-31-Luglio-2026.pdf", "https://www.vaticanstate.va/en/state-and-government/general-informations/population.html", "https://vaticanstate.va/en/state-and-government/legislation-and-regulations/staff-regulations-of-the-governorate.html", "https://www.vatican.va/content/leo-xiv/it/motu_proprio/documents/20251123-regolamento-personale-curia-romana.html", "https://vistoperitalia.esteri.it/", "https://ambhanoi.esteri.it/en/servizi-consolari-e-visti/servizi-per-il-cittadino-straniero/visti/", "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41", "https://www.vietcombank.com.vn/"],
    verifiedAt: "2026-12-26",
  },
};
