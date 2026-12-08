/**
 * For The People — Recruitment Platform Service Layer
 *
 * Supports live REST API integration via `VITE_API_BASE_URL` with an automatic
 * validated `localStorage` fallback for static/offline deployments.
 */

import seedJobs from '../data/jobs.json';

const API_BASE = (import.meta.env?.VITE_API_BASE_URL || '').replace(/\/+$/, '');
const JOBS_STORAGE_KEY = 'ftp_jobs_v1';

export function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email || '').trim());
}

function createRef(prefix) {
  const token =
    typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
      ? crypto.randomUUID().slice(0, 8).toUpperCase()
      : Math.random().toString(36).slice(2, 10).toUpperCase();
  return `FTP-${prefix}-${token}`;
}

function persistLocal(storageKey, record) {
  try {
    const existing = JSON.parse(localStorage.getItem(storageKey) || '[]');
    const next = Array.isArray(existing) ? [record, ...existing].slice(0, 50) : [record];
    localStorage.setItem(storageKey, JSON.stringify(next));
  } catch {
    // Ignore restricted storage environments
  }
}

async function postOrPersist(endpoint, storageKey, prefix, payload) {
  const referenceId = createRef(prefix);
  const record = { ...payload, referenceId, submittedAt: new Date().toISOString() };

  if (API_BASE) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 8000);
    try {
      const res = await fetch(`${API_BASE}${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(record),
        signal: controller.signal,
      });
      if (!res.ok) throw new Error(`Request failed (${res.status}). Please try again.`);
      const data = await res.json().catch(() => ({}));
      return { ok: true, mode: 'live', referenceId: data.referenceId || referenceId };
    } finally {
      clearTimeout(timer);
    }
  }

  persistLocal(storageKey, record);
  return { ok: true, mode: 'local', referenceId };
}

export async function listJobs() {
  if (API_BASE) {
    try {
      const res = await fetch(`${API_BASE}/api/jobs`);
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data)) return data;
      }
    } catch {
      // Fallback to local/seed data
    }
  }

  try {
    const saved = localStorage.getItem(JOBS_STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch {
    // Ignore storage errors
  }

  return seedJobs;
}

export async function getJobById(id) {
  const all = await listJobs();
  return all.find((job) => job.id === id) || null;
}

export async function createJob({ title, location, type, department, salary, experienceLevel, description, requirements }) {
  if (!title?.trim() || !location?.trim() || !department?.trim() || !description?.trim()) {
    throw new Error('Title, location, department, and description are required.');
  }

  const slug = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
  const id = `${slug}-${Date.now().toString(36).slice(-4)}`;

  const newJob = {
    id,
    title: title.trim(),
    location: location.trim(),
    type: type || 'Full-time',
    department: department.trim(),
    salary: salary?.trim() || 'Market Related (ZAR)',
    experienceLevel: experienceLevel || 'Mid-Senior',
    status: 'Open',
    postedDate: new Date().toISOString().slice(0, 10),
    closingDate: new Date(Date.now() + 30 * 86400000).toISOString().slice(0, 10),
    description: description.trim(),
    requirements: Array.isArray(requirements) && requirements.length > 0
      ? requirements
      : ['Relevant industry experience', 'Strong communication and technical execution'],
  };

  const current = await listJobs();
  const updated = [newJob, ...current];
  try {
    localStorage.setItem(JOBS_STORAGE_KEY, JSON.stringify(updated));
  } catch {
    // Ignore storage errors
  }
  return newJob;
}

export async function submitCompanyInquiry({ firstName, lastName, email, phone, company, details, popiaConsent }) {
  if (!firstName?.trim() || !lastName?.trim() || !validateEmail(email) || !company?.trim() || !details?.trim()) {
    throw new Error('Please fill in all required fields including a valid work email.');
  }
  if (!popiaConsent) {
    throw new Error('Please acknowledge POPIA consent before submitting.');
  }
  return postOrPersist('/api/inquiries/company', 'ftp_company_inquiries', 'CMP', {
    firstName: firstName.trim(),
    lastName: lastName.trim(),
    email: email.trim(),
    phone: phone?.trim() || '',
    company: company.trim(),
    details: details.trim(),
  });
}

export async function submitPartnerInquiry({ firstName, lastName, email, phone, company, message, popiaConsent }) {
  if (!firstName?.trim() || !lastName?.trim() || !validateEmail(email) || !company?.trim() || !message?.trim()) {
    throw new Error('Please fill in all required fields including a valid work email.');
  }
  if (!popiaConsent) {
    throw new Error('Please acknowledge POPIA consent before submitting.');
  }
  return postOrPersist('/api/inquiries/partner', 'ftp_partner_inquiries', 'PRT', {
    firstName: firstName.trim(),
    lastName: lastName.trim(),
    email: email.trim(),
    phone: phone?.trim() || '',
    company: company.trim(),
    message: message.trim(),
  });
}

export async function submitNewsletter({ email }) {
  if (!validateEmail(email)) {
    throw new Error('Please enter a valid email address.');
  }
  return postOrPersist('/api/newsletter', 'ftp_newsletter', 'NWS', {
    email: email.trim().toLowerCase(),
  });
}

export async function submitJobApplication({ jobId, jobTitle, fullName, email, phone, portfolioUrl, cvFileName, coverNote, popiaConsent }) {
  if (!fullName?.trim() || !validateEmail(email)) {
    throw new Error('Please provide your full name and a valid email address.');
  }
  if (!popiaConsent) {
    throw new Error('Please consent to POPIA candidate data processing.');
  }
  return postOrPersist('/api/applications', 'ftp_job_applications', 'APP', {
    jobId,
    jobTitle,
    fullName: fullName.trim(),
    email: email.trim(),
    phone: phone?.trim() || '',
    portfolioUrl: portfolioUrl?.trim() || '',
    cvFileName: cvFileName || 'Not attached',
    coverNote: coverNote?.trim() || '',
  });
}
