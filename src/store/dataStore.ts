import {
  DashboardData, Certificate, OccupationalHealthData,
  InjuryRecord, ExternalInspection,
} from '../types';
import {
  dashboardData as mockDashboard,
  certificates as mockCertificates,
  occupationalHealthData as mockOccupationalHealth,
  injuryData as mockInjuries,
  externalInspections as mockInspections,
} from '../mock/data';

const STORAGE_KEY = 'ehs-data';

interface Store {
  dashboardData: DashboardData;
  certificates: Certificate[];
  occupationalHealth: OccupationalHealthData;
  injuries: InjuryRecord[];
  inspections: ExternalInspection[];
}

function defaultStore(): Store {
  return {
    dashboardData: mockDashboard,
    certificates: mockCertificates,
    occupationalHealth: mockOccupationalHealth,
    injuries: mockInjuries,
    inspections: mockInspections,
  };
}

function loadStore(): Store {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Store;
      // validate essential fields exist
      if (parsed.dashboardData && parsed.certificates) return parsed;
    }
  } catch { /* ignore */ }
  return defaultStore();
}

function saveStore(store: Store) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
}

let cached = loadStore();

export function getData(): Store {
  return cached;
}

export function updateDashboardData(data: DashboardData) {
  cached.dashboardData = data;
  saveStore(cached);
}

export function updateCertificates(data: Certificate[]) {
  cached.certificates = data;
  saveStore(cached);
}

export function updateOccupationalHealth(data: OccupationalHealthData) {
  cached.occupationalHealth = data;
  saveStore(cached);
}

export function updateInjuries(data: InjuryRecord[]) {
  cached.injuries = data;
  saveStore(cached);
}

export function updateInspections(data: ExternalInspection[]) {
  cached.inspections = data;
  saveStore(cached);
}

export function importAll(data: Store) {
  cached = data;
  saveStore(cached);
}

export function exportAll(): Store {
  return { ...cached };
}

export function resetAll() {
  cached = defaultStore();
  saveStore(cached);
}
