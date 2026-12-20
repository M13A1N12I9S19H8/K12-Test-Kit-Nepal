import React, { useState } from 'react';
import { X } from 'lucide-react';
import {
  CLASS_LEVELS,
  NEPAL_PROVINCES,
  PROVINCE_DISTRICTS,
} from '../data/nebCurriculum';
import { ClassLevel, StudentRecord } from '../types';

interface RegisterStudentModalProps {
  open: boolean;
  defaultEmail?: string;
  onClose: () => void;
  onSubmit: (student: StudentRecord) => Promise<void>;
}

export function RegisterStudentModal({
  open,
  defaultEmail = '',
  onClose,
  onSubmit,
}: RegisterStudentModalProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState(defaultEmail);
  const [phone, setPhone] = useState('');
  const [school, setSchool] = useState('');
  const [province, setProvince] = useState<string>('Bagmati Province');
  const [district, setDistrict] = useState<string>('Kathmandu');
  const [currentClass, setCurrentClass] = useState<ClassLevel>(8);
  const [stream, setStream] = useState<StudentRecord['stream']>('General');
  const [error, setError] = useState<string | null>(null);

  if (!open) return null;

  const districts = PROVINCE_DISTRICTS[province] ?? ['Kathmandu'];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim()) {
      setError('Full name and email address are required.');
      return;
    }
    setError(null);
    const student: StudentRecord = {
      studentId: `STU-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`,
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      school: school.trim(),
      province,
      district,
      currentClass,
      unlockedUpTo: currentClass,
      stream,
      registeredAt: new Date().toISOString().slice(0, 10),
    };
    await onSubmit(student);
    setFullName('');
    setPhone('');
    setSchool('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-40 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
    >
      <div className="w-full max-w-lg rounded-xl border border-slate-200 bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
          <h3
            className="text-lg font-semibold text-slate-900"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Register K12 Student
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 px-6 py-5">
          {error && (
            <div className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-800">
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-1 sm:col-span-2">
              <label className="block text-xs font-medium text-slate-700">
                Full Name *
              </label>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="e.g. Aarav Shrestha"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-[#1e3a8a] focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-medium text-slate-700">
                Email (for Gmail reports) *
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="student@school.edu.np"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-[#1e3a8a] focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-medium text-slate-700">
                Phone Number
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="98XXXXXXXX"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-[#1e3a8a] focus:outline-none"
              />
            </div>

            <div className="space-y-1 sm:col-span-2">
              <label className="block text-xs font-medium text-slate-700">
                School / College Name
              </label>
              <input
                type="text"
                value={school}
                onChange={(e) => setSchool(e.target.value)}
                placeholder="e.g. Viswa Niketan Secondary School"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-[#1e3a8a] focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-medium text-slate-700">
                Province
              </label>
              <select
                value={province}
                onChange={(e) => {
                  const p = e.target.value;
                  setProvince(p);
                  setDistrict(PROVINCE_DISTRICTS[p]?.[0] ?? 'Kathmandu');
                }}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900"
              >
                {NEPAL_PROVINCES.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-medium text-slate-700">
                District
              </label>
              <select
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900"
              >
                {districts.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-medium text-slate-700">
                Starting Class
              </label>
              <select
                value={currentClass}
                onChange={(e) => setCurrentClass(Number(e.target.value) as ClassLevel)}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900"
              >
                {CLASS_LEVELS.map((lvl) => (
                  <option key={lvl} value={lvl}>
                    Class {lvl}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-medium text-slate-700">
                Academic Stream
              </label>
              <select
                value={stream}
                onChange={(e) => setStream(e.target.value as StudentRecord['stream'])}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900"
              >
                <option value="General">General (Classes 1–10)</option>
                <option value="Science">Science (+2 / Cert 700)</option>
                <option value="Management">Management</option>
                <option value="Humanities">Humanities</option>
              </select>
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 border-t border-slate-100 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-lg bg-[#0f172a] px-4 py-2 text-sm font-semibold text-white hover:bg-[#1e293b]"
            >
              Continue to Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
