const fs = require('fs');
const path = require('path');

let mode = 'sqlite';
let sqliteDb = null;
let pgPool = null;

async function initDatabase() {
  if (process.env.DATABASE_URL) {
    mode = 'postgres';
    const { Pool } = require('pg');
    pgPool = new Pool({
      connectionString: process.env.DATABASE_URL,
      ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false
    });

    await pgPool.query(`
      CREATE TABLE IF NOT EXISTS appointments (
        id SERIAL PRIMARY KEY,
        reference_code VARCHAR(32) UNIQUE NOT NULL,
        unit VARCHAR(40) NOT NULL CHECK (unit IN ('odontologia', 'medicina_estetica')),
        treatment VARCHAR(120) NOT NULL,
        specialist VARCHAR(120) NOT NULL,
        appointment_date VARCHAR(10) NOT NULL,
        appointment_time VARCHAR(5) NOT NULL,
        patient_name VARCHAR(120) NOT NULL,
        patient_email VARCHAR(160) NOT NULL,
        patient_phone VARCHAR(40),
        language VARCHAR(5) NOT NULL DEFAULT 'EN',
        notes TEXT,
        privacy_consent BOOLEAN NOT NULL DEFAULT TRUE,
        status VARCHAR(20) NOT NULL DEFAULT 'confirmed',
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        UNIQUE (unit, appointment_date, appointment_time)
      );
    `);

    await pgPool.query(`
      CREATE TABLE IF NOT EXISTS leads (
        id SERIAL PRIMARY KEY,
        full_name VARCHAR(120) NOT NULL,
        email VARCHAR(160) NOT NULL,
        phone VARCHAR(40),
        specialty VARCHAR(60) NOT NULL DEFAULT 'general',
        message TEXT NOT NULL,
        language VARCHAR(5) NOT NULL DEFAULT 'EN',
        privacy_consent BOOLEAN NOT NULL DEFAULT TRUE,
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      );
    `);

    return mode;
  }

  // Local fallback using Node 22 built-in SQLite (zero native build dependencies)
  mode = 'sqlite';
  const { DatabaseSync } = require('node:sqlite');
  const dataDir = path.join(__dirname, '..', 'data');
  fs.mkdirSync(dataDir, { recursive: true });
  const dbPath = path.join(dataDir, 'atelier.db');
  sqliteDb = new DatabaseSync(dbPath);

  sqliteDb.exec(`
    CREATE TABLE IF NOT EXISTS appointments (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      reference_code TEXT UNIQUE NOT NULL,
      unit TEXT NOT NULL CHECK (unit IN ('odontologia', 'medicina_estetica')),
      treatment TEXT NOT NULL,
      specialist TEXT NOT NULL,
      appointment_date TEXT NOT NULL,
      appointment_time TEXT NOT NULL,
      patient_name TEXT NOT NULL,
      patient_email TEXT NOT NULL,
      patient_phone TEXT,
      language TEXT NOT NULL DEFAULT 'EN',
      notes TEXT,
      privacy_consent INTEGER NOT NULL DEFAULT 1,
      status TEXT NOT NULL DEFAULT 'confirmed',
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      UNIQUE (unit, appointment_date, appointment_time)
    );

    CREATE TABLE IF NOT EXISTS leads (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      full_name TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT,
      specialty TEXT NOT NULL DEFAULT 'general',
      message TEXT NOT NULL,
      language TEXT NOT NULL DEFAULT 'EN',
      privacy_consent INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
  `);

  return mode;
}

function getDbMode() {
  return mode;
}

async function getBookedTimes(unit, date) {
  if (mode === 'postgres') {
    const { rows } = await pgPool.query(
      `SELECT appointment_time FROM appointments WHERE unit = $1 AND appointment_date = $2 AND status != 'cancelled'`,
      [unit, date]
    );
    return rows.map((r) => r.appointment_time);
  }
  const stmt = sqliteDb.prepare(
    `SELECT appointment_time FROM appointments WHERE unit = ? AND appointment_date = ? AND status != 'cancelled'`
  );
  return stmt.all(unit, date).map((r) => r.appointment_time);
}

async function createAppointment(payload) {
  const ref = `AV-${new Date().getFullYear()}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;

  if (mode === 'postgres') {
    const { rows } = await pgPool.query(
      `INSERT INTO appointments (
        reference_code, unit, treatment, specialist, appointment_date, appointment_time,
        patient_name, patient_email, patient_phone, language, notes, privacy_consent
      ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12)
      RETURNING id, reference_code, unit, treatment, specialist, appointment_date, appointment_time, status, created_at`,
      [
        ref,
        payload.unit,
        payload.treatment,
        payload.specialist,
        payload.appointment_date,
        payload.appointment_time,
        payload.patient_name,
        payload.patient_email,
        payload.patient_phone || null,
        payload.language || 'EN',
        payload.notes || null,
        true
      ]
    );
    return rows[0];
  }

  const stmt = sqliteDb.prepare(
    `INSERT INTO appointments (
      reference_code, unit, treatment, specialist, appointment_date, appointment_time,
      patient_name, patient_email, patient_phone, language, notes, privacy_consent
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1)`
  );
  const info = stmt.run(
    ref,
    payload.unit,
    payload.treatment,
    payload.specialist,
    payload.appointment_date,
    payload.appointment_time,
    payload.patient_name,
    payload.patient_email,
    payload.patient_phone || null,
    payload.language || 'ES',
    payload.notes || null
  );

  return {
    id: Number(info.lastInsertRowid),
    reference_code: ref,
    unit: payload.unit,
    treatment: payload.treatment,
    specialist: payload.specialist,
    appointment_date: payload.appointment_date,
    appointment_time: payload.appointment_time,
    status: 'confirmed',
    created_at: new Date().toISOString()
  };
}

async function createLead(payload) {
  if (mode === 'postgres') {
    const { rows } = await pgPool.query(
      `INSERT INTO leads (full_name, email, phone, specialty, message, language, privacy_consent)
       VALUES ($1,$2,$3,$4,$5,$6,$7)
       RETURNING id, full_name, email, specialty, created_at`,
      [
        payload.full_name,
        payload.email,
        payload.phone || null,
        payload.specialty || 'general',
        payload.message,
        payload.language || 'EN',
        true
      ]
    );
    return rows[0];
  }

  const stmt = sqliteDb.prepare(
    `INSERT INTO leads (full_name, email, phone, specialty, message, language, privacy_consent)
     VALUES (?, ?, ?, ?, ?, ?, 1)`
  );
  const info = stmt.run(
    payload.full_name,
    payload.email,
    payload.phone || null,
    payload.specialty || 'general',
    payload.message,
    payload.language || 'ES'
  );

  return {
    id: Number(info.lastInsertRowid),
    full_name: payload.full_name,
    email: payload.email,
    specialty: payload.specialty || 'general',
    created_at: new Date().toISOString()
  };
}

async function getAdminOverview() {
  if (mode === 'postgres') {
    const appts = await pgPool.query(
      `SELECT id, reference_code, unit, treatment, specialist, appointment_date, appointment_time, patient_name, patient_email, language, status, created_at
       FROM appointments ORDER BY created_at DESC LIMIT 50`
    );
    const leads = await pgPool.query(
      `SELECT id, full_name, email, specialty, message, language, created_at
       FROM leads ORDER BY created_at DESC LIMIT 50`
    );
    return { appointments: appts.rows, leads: leads.rows };
  }

  const appointments = sqliteDb
    .prepare(
      `SELECT id, reference_code, unit, treatment, specialist, appointment_date, appointment_time, patient_name, patient_email, language, status, created_at
       FROM appointments ORDER BY created_at DESC LIMIT 50`
    )
    .all();
  const leads = sqliteDb
    .prepare(
      `SELECT id, full_name, email, specialty, message, language, created_at
       FROM leads ORDER BY created_at DESC LIMIT 50`
    )
    .all();
  return { appointments, leads };
}

module.exports = {
  initDatabase,
  getDbMode,
  getBookedTimes,
  createAppointment,
  createLead,
  getAdminOverview
};
