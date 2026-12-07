/**
 * StudyWay Tunisia - Budget, Currency & Date Service
 */

import { CONFIG } from "../config.js";
import { COUNTRIES } from "../data/countries.js";
import { UNIVERSITIES } from "../data/universities.js";
import { Storage } from "./storage.js";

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

  // Convert any amount to the desired target currency
  convert(amount, fromCurrency, toCurrency) {
    if (fromCurrency === toCurrency) return amount;

    // Convert from source to TND baseline first
    let amountInTnd = amount;
    if (fromCurrency === "EUR") {
      amountInTnd = amount * CONFIG.EXCHANGE_RATES.EUR_TO_TND;
    } else if (fromCurrency === "CAD") {
      amountInTnd = amount * CONFIG.EXCHANGE_RATES.CAD_TO_TND;
    }

    // Convert from TND baseline to target currency
    if (toCurrency === "TND") return amountInTnd;
    if (toCurrency === "EUR") return amountInTnd * CONFIG.EXCHANGE_RATES.TND_TO_EUR;
    if (toCurrency === "CAD") return amountInTnd * CONFIG.EXCHANGE_RATES.TND_TO_CAD;

    return amount;
  },

  // Format currency with symbol and French locale
  format(amountInEurOrCad, sourceCurrency = "EUR", overrideTargetCurrency = null) {
    const target = overrideTargetCurrency || this.getCurrentCurrency();
    const converted = this.convert(amountInEurOrCad, sourceCurrency, target);
    const rounded = Math.round(converted);

    if (target === "TND") {
      return rounded.toLocaleString("fr-FR") + " DT";
    } else if (target === "CAD") {
      return rounded.toLocaleString("fr-FR") + " $ CAD";
    }
    return rounded.toLocaleString("fr-FR") + " €";
  },

  // Helper to format both EUR and TND together: e.g. "2 770 € (~9 280 DT)"
  formatDual(amountInEurOrCad, sourceCurrency = "EUR") {
    const primary = this.format(amountInEurOrCad, sourceCurrency, "EUR");
    const tnd = this.format(amountInEurOrCad, sourceCurrency, "TND");
    return `${primary} (${tnd})`;
  },

  // Calculate annual budget for a program
  calculateProgramBudget(program) {
    const uni = UNIVERSITIES.find(u => u.id === program.universityId);
    if (!uni) return null;

    const country = COUNTRIES[uni.country];
    if (!country) return null;

    const monthlyLiving = country.livingCostPerMonth;
    const annualLiving = monthlyLiving * 12;

    // Itemized breakdown in native country currency
    const isCad = program.currency === "CAD";
    const srcCurrency = isCad ? "CAD" : "EUR";

    // Convert standard items to program currency if needed
    const flightInSrc = isCad ? country.flightRoundTrip * CONFIG.EXCHANGE_RATES.EUR_TO_CAD : country.flightRoundTrip;
    const visaFeeInSrc = country.visaFee;
    const campusFeeInSrc = country.campusFranceFee;
    const insuranceInSrc = country.insuranceAnnual;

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
    // Normalize to midnight
    target.setHours(0, 0, 0, 0);
    now.setHours(0, 0, 0, 0);
    const diffTime = target - now;
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  }
};
