/**
 * StudyWay Tunisia - Budget, Currency & Date Service
 */

import { CONFIG } from "../config.js";
import { COUNTRIES } from "../data/countries.js";
import { UNIVERSITIES } from "../data/universities.js";
import { Storage } from "./storage.js";

const CURRENCY_TO_TND = {
  TND: 1,
  EUR: CONFIG.EXCHANGE_RATES.EUR_TO_TND,
  CAD: CONFIG.EXCHANGE_RATES.CAD_TO_TND,
  GBP: CONFIG.EXCHANGE_RATES.GBP_TO_TND,
  CHF: CONFIG.EXCHANGE_RATES.CHF_TO_TND,
  USD: CONFIG.EXCHANGE_RATES.USD_TO_TND,
  AUD: CONFIG.EXCHANGE_RATES.AUD_TO_TND,
  SEK: CONFIG.EXCHANGE_RATES.SEK_TO_TND,
  NOK: CONFIG.EXCHANGE_RATES.NOK_TO_TND
};

const CURRENCY_LABELS = {
  TND: " DT",
  EUR: " €",
  CAD: " $ CAD",
  GBP: " £",
  CHF: " CHF",
  USD: " $",
  AUD: " $ AUD",
  SEK: " SEK",
  NOK: " NOK"
};

export const BudgetService = {
  // Get active currency preference ('EUR' or 'TND')
  getCurrentCurrency() {
    return Storage.get("preferred_currency", CONFIG.DEFAULT_CURRENCY);
  },

  setCurrency(curr) {
    if (curr === "EUR" || curr === "TND") {
      Storage.set("preferred_currency", curr);
    }
  },

  // Convert any supported currency to the desired target currency
  convert(amount, fromCurrency = "EUR", toCurrency = "EUR") {
    if (fromCurrency === toCurrency) return amount;
    const fromRate = CURRENCY_TO_TND[fromCurrency] || CURRENCY_TO_TND.EUR;
    const toRate = CURRENCY_TO_TND[toCurrency] || CURRENCY_TO_TND.EUR;
    return (amount * fromRate) / toRate;
  },

  // Format currency with symbol and French locale
  format(amount, sourceCurrency = "EUR", overrideTargetCurrency = null) {
    const target = overrideTargetCurrency || this.getCurrentCurrency();
    const converted = this.convert(amount, sourceCurrency, target);
    const rounded = Math.round(converted);
    return rounded.toLocaleString("fr-FR") + (CURRENCY_LABELS[target] || ` ${target}`);
  },

  // Helper to format both EUR and TND together: e.g. "2 770 € (~9 280 DT)"
  formatDual(amount, sourceCurrency = "EUR") {
    const primary = this.format(amount, sourceCurrency, "EUR");
    const tnd = this.format(amount, sourceCurrency, "TND");
    return `${primary} (${tnd})`;
  },

  // Calculate annual budget for a program
  calculateProgramBudget(program) {
    const uni = UNIVERSITIES.find(u => u.id === program.universityId);
    if (!uni) return null;

    const country = COUNTRIES[uni.country];
    if (!country) return null;

    const srcCurrency = program.currency || country.currency || "EUR";
    const countryCurr = country.currency || "EUR";
    const toSrc = (amt, from = countryCurr) => this.convert(amt, from, srcCurrency);

    const annualLiving = toSrc((country.livingCostPerMonth || 800) * 12, countryCurr);
    const flightInSrc = toSrc(country.flightRoundTrip || 300, "EUR");
    const visaFeeInSrc = toSrc(country.visaFee || 0, countryCurr);
    const campusFeeInSrc = toSrc(country.campusFranceFee || 0, countryCurr);
    const insuranceInSrc = toSrc(country.insuranceAnnual || 0, countryCurr);

    const breakdown = {
      "Frais de scolarité": program.feePerYear,
      "Logement & Résidence (12 mois)": annualLiving * 0.45,
      "Alimentation & Vie quotidienne": annualLiving * 0.28,
      "Transport local étudiant": annualLiving * 0.07,
      "Assurance maladie & Mutuelle": insuranceInSrc,
      "Frais de visa & Biométrie": visaFeeInSrc,
      "Frais de dossier / Procédure": campusFeeInSrc,
      "Billet d'avion A/R Tunis": flightInSrc,
      "Dépenses diverses & Installation": annualLiving * 0.20
    };

    const totalInSrc = Object.values(breakdown).reduce((sum, val) => sum + val, 0);
    const totalInEur = this.convert(totalInSrc, srcCurrency, "EUR");
    const totalInTnd = this.convert(totalInSrc, srcCurrency, "TND");

    return {
      currency: srcCurrency,
      breakdown,
      totalNative: totalInSrc,
      totalEur: totalInEur,
      totalTnd: totalInTnd
    };
  },

  // Date formatting helpers
  formatDate(dateString) {
    if (!dateString) return "—";
    try {
      const d = new Date(dateString);
      return d.toLocaleDateString("fr-FR", {
        day: "numeric",
        month: "short",
        year: "numeric"
      });
    } catch (e) {
      return dateString;
    }
  },

  getDaysRemaining(dateString) {
    if (!dateString) return 0;
    const target = new Date(dateString);
    const now = new Date();
    target.setHours(0, 0, 0, 0);
    now.setHours(0, 0, 0, 0);
    const diffTime = target - now;
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  }
};
