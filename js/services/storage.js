/**
 * StudyWay Tunisia - Storage Service (LocalStorage abstraction & Backup)
 */

const PREFIX = "sw_";

export const Storage = {
  // Optional hooks (set by the Auth service when the database API is active)
  onSet: null,
  onRemove: null,

  get(key, defaultValue = null) {
    try {
      const item = localStorage.getItem(PREFIX + key);
      return item !== null ? JSON.parse(item) : defaultValue;
    } catch (e) {
      console.warn(`[Storage] Error reading ${key}:`, e);
      return defaultValue;
    }
  },

  set(key, value) {
    try {
      localStorage.setItem(PREFIX + key, JSON.stringify(value));
      if (this.onSet) this.onSet(key, value);
      return true;
    } catch (e) {
      console.error(`[Storage] Error writing ${key}:`, e);
      return false;
    }
  },

  remove(key) {
    try {
      localStorage.removeItem(PREFIX + key);
      if (this.onRemove) this.onRemove(key);
    } catch (e) {
      console.error(`[Storage] Error removing ${key}:`, e);
    }
  },

  clearAll() {
    try {
      const keys = Object.keys(localStorage).filter(k => k.startsWith(PREFIX));
      keys.forEach(k => localStorage.removeItem(k));
    } catch (e) {
      console.error("[Storage] Error clearing storage:", e);
    }
  },

  // Export all application data as a downloadable JSON file
  exportBackup() {
    const backup = {};
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key && key.startsWith(PREFIX)) {
        try {
          backup[key.replace(PREFIX, "")] = JSON.parse(localStorage.getItem(key));
        } catch (e) {
          backup[key.replace(PREFIX, "")] = localStorage.getItem(key);
        }
      }
    }

    const blob = new Blob([JSON.stringify(backup, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `studyway_tunisia_backup_${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  },

  // Import JSON backup
  importBackup(jsonString) {
    try {
      const data = JSON.parse(jsonString);
      if (typeof data !== "object" || data === null) {
        throw new Error("Format de fichier de sauvegarde invalide.");
      }
      Object.entries(data).forEach(([k, v]) => {
        this.set(k, v);
      });
      return { success: true };
    } catch (e) {
      return { success: false, error: e.message };
    }
  },

  // Write without triggering the sync hook (used when loading data from the server)
  setSilent(key, value) {
    try { localStorage.setItem(PREFIX + key, JSON.stringify(value)); } catch (e) { /* ignore */ }
  },

  removeSilent(key) {
    try { localStorage.removeItem(PREFIX + key); } catch (e) { /* ignore */ }
  }
};
