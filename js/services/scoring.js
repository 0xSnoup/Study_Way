/**
 * StudyWay Tunisia - Compatibility Scoring Algorithm
 */

import { CONFIG } from "../config.js";
import { UNIVERSITIES } from "../data/universities.js";
import { BudgetService } from "./budget.js";

const LEVEL_RANKS = {
  A1: 0,
  A2: 1,
  B1: 2,
  B2: 3,
  C1: 4,
  C2: 5
};

export const ScoringService = {
  /**
   * Calculates a match score (0 to 100%) between a program and a student's profile.
   * Returns null if profile is not configured.
   */
  calculateScore(program, profile) {
    if (!profile || !profile.level) {
      return null;
    }

    const uni = UNIVERSITIES.find(u => u.id === program.universityId);
    if (!uni) return null;

    let totalScore = 0;
    const details = {};

    // 1. Destination Country Match (Max 20 pts)
    if (profile.preferredCountries && profile.preferredCountries.length > 0) {
      if (profile.preferredCountries.includes(uni.country)) {
        details.country = 20;
      } else {
        details.country = 0;
      }
    } else {
      details.country = 10; // Neutral if no preference
    }
    totalScore += details.country;

    // 2. Study Level Match (Max 15 pts)
    if (profile.level === program.level) {
      details.level = 15;
    } else if (profile.level === "Master" && program.level === "Cycle d'Ingénieur") {
      details.level = 13; // Highly compatible in Tunisia
    } else {
      details.level = 0;
    }
    totalScore += details.level;

    // 3. Field of Study Match (Max 10 pts)
    if (!profile.field || profile.field === "Indifférent" || profile.field === program.field) {
      details.field = 10;
    } else {
      details.field = 2;
    }
    totalScore += details.field;

    // 4. Academic Average / GPA Match (/20) (Max 20 pts)
    if (profile.average) {
      const studentAvg = parseFloat(profile.average);
      const programMin = program.minAverage;

      if (studentAvg >= programMin) {
        details.gpa = 20;
      } else {
        const gap = programMin - studentAvg;
        // Subtract 5 pts per point below requirement, minimum 0
        details.gpa = Math.max(0, Math.round(20 - (gap * 6)));
      }
    } else {
      details.gpa = 10; // Neutral
    }
    totalScore += details.gpa;

    // 5. Language Proficiency Match (Max 20 pts)
    const requiredLevelRank = LEVEL_RANKS[program.languageReq] ?? 3; // Default B2
    const studentLevelStr = profile.languages?.[program.language];
    const studentLevelRank = studentLevelStr ? LEVEL_RANKS[studentLevelStr] : -1;

    if (studentLevelRank >= requiredLevelRank) {
      details.language = 20;
    } else if (studentLevelRank >= 0) {
      // Partial credit if candidate has some knowledge
      details.language = Math.round(20 * (studentLevelRank + 1) / (requiredLevelRank + 1));
    } else {
      details.language = 0;
    }
    totalScore += details.language;

    // 6. Budget Compatibility (Max 15 pts)
    if (profile.budgetEur && profile.budgetEur > 0) {
      const progBudget = BudgetService.calculateProgramBudget(program);
      const totalProgEur = progBudget ? progBudget.totalEur : 12000;

      if (totalProgEur <= profile.budgetEur) {
        details.budget = 15;
      } else {
        const ratio = profile.budgetEur / totalProgEur;
        details.budget = Math.max(0, Math.round(15 * ratio));
      }
    } else {
      details.budget = 10; // Neutral
    }
    totalScore += details.budget;

    const finalScore = Math.min(100, Math.max(0, Math.round(totalScore)));

    return {
      score: finalScore,
      details,
      isHigh: finalScore >= 75,
      isMedium: finalScore >= 50 && finalScore < 75,
      isLow: finalScore < 50
    };
  }
};
