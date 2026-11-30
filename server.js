require('dotenv').config();
const path = require('path');
const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const {
  initDatabase,
  getDbMode,
  getBookedTimes,
  createAppointment,
  createLead,
  getAdminOverview
} = require('./db/database');

const app = express();
const PORT = process.env.PORT || 3000;

const STANDARD_SLOTS = ['09:00', '10:00', '11:00', '12:00', '14:30', '15:30', '16:30', '17:30'];

app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        styleSrc: ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com'],
        fontSrc: ["'self'", 'https://fonts.gstatic.com'],
        imgSrc: ["'self'", 'data:'],
        scriptSrc: ["'self'"]
      }
    }
  })
);
app.use(cors());
app.use(express.json({ limit: '100kb' }));
app.use(express.static(path.join(__dirname, 'public')));

function isValidEmail(email) {
  return typeof email === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

function isValidDate(dateStr) {
  return typeof dateStr === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(dateStr);
}

app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    service: 'atelier-vance-editorial',
    database: getDbMode(),
    timestamp: new Date().toISOString()
  });
});

app.get('/api/availability', async (req, res) => {
  try {
    const { unit, date } = req.query;
    if (!['odontologia', 'medicina_estetica'].includes(unit)) {
      return res.status(400).json({ error: 'Invalid unit. Use odontologia or medicina_estetica.' });
    }
    if (!isValidDate(date)) {
      return res.status(400).json({ error: 'Invalid date format. Use YYYY-MM-DD.' });
    }

    const booked = await getBookedTimes(unit, date);
    const slots = STANDARD_SLOTS.map((time) => ({
      time,
      available: !booked.includes(time)
    }));

    return res.json({ unit, date, slots });
  } catch (err) {
    console.error('Availability error:', err);
    return res.status(500).json({ error: 'Unable to fetch availability.' });
  }
});

app.post('/api/appointments', async (req, res) => {
  try {
    const {
      unit,
      treatment,
      specialist = 'Dra. Elena Vance',
      appointment_date,
      appointment_time,
      patient_name,
      patient_email,
      patient_phone,
      language = 'ES',
      notes,
      privacy_consent
    } = req.body || {};

    if (!['odontologia', 'medicina_estetica'].includes(unit)) {
      return res.status(400).json({ error: 'Unidad clínica inválida.' });
    }
    if (!treatment || typeof treatment !== 'string' || treatment.trim().length < 2) {
      return res.status(400).json({ error: 'Seleccione un tratamiento.' });
    }
    if (!isValidDate(appointment_date) || !STANDARD_SLOTS.includes(appointment_time)) {
      return res.status(400).json({ error: 'Fecha u horario inválido.' });
    }
    if (!patient_name || typeof patient_name !== 'string' || patient_name.trim().length < 2) {
      return res.status(400).json({ error: 'Ingrese su nombre completo.' });
    }
    if (!isValidEmail(patient_email)) {
      return res.status(400).json({ error: 'Ingrese un correo electrónico válido.' });
    }
    if (privacy_consent !== true) {
      return res.status(400).json({ error: 'Debe aceptar la política de privacidad (LPD Suiza).' });
    }

    const record = await createAppointment({
      unit,
      treatment: treatment.trim().slice(0, 120),
      specialist: String(specialist).trim().slice(0, 120),
      appointment_date,
      appointment_time,
      patient_name: patient_name.trim().slice(0, 120),
      patient_email: patient_email.trim().toLowerCase().slice(0, 160),
      patient_phone: patient_phone ? String(patient_phone).trim().slice(0, 40) : null,
      language: ['DE', 'ES', 'IT'].includes(language) ? language : 'ES',
      notes: notes ? String(notes).trim().slice(0, 500) : null
    });

    return res.status(201).json({ message: 'Reserva confirmada', appointment: record });
  } catch (err) {
    const msg = String(err.message || '');
    if (msg.includes('UNIQUE') || err.code === '23505') {
      return res.status(409).json({ error: 'Ese horario ya fue reservado. Por favor elija otro.' });
    }
    console.error('Create appointment error:', err);
    return res.status(500).json({ error: 'Error interno al registrar la cita.' });
  }
});

app.post('/api/leads', async (req, res) => {
  try {
    const { full_name, email, phone, specialty = 'general', message, language = 'ES', privacy_consent } =
      req.body || {};

    if (!full_name || typeof full_name !== 'string' || full_name.trim().length < 2) {
      return res.status(400).json({ error: 'Ingrese su nombre completo.' });
    }
    if (!isValidEmail(email)) {
      return res.status(400).json({ error: 'Ingrese un correo electrónico válido.' });
    }
    if (!message || typeof message !== 'string' || message.trim().length < 5) {
      return res.status(400).json({ error: 'Escriba brevemente su consulta.' });
    }
    if (privacy_consent !== true) {
      return res.status(400).json({ error: 'Debe aceptar la política de privacidad (LPD Suiza).' });
    }

    const record = await createLead({
      full_name: full_name.trim().slice(0, 120),
      email: email.trim().toLowerCase().slice(0, 160),
      phone: phone ? String(phone).trim().slice(0, 40) : null,
      specialty: String(specialty).trim().slice(0, 60),
      message: message.trim().slice(0, 1000),
      language: ['DE', 'ES', 'IT'].includes(language) ? language : 'ES'
    });

    return res.status(201).json({ message: 'Consulta recibida', lead: record });
  } catch (err) {
    console.error('Create lead error:', err);
    return res.status(500).json({ error: 'Error interno al registrar la consulta.' });
  }
});

app.get('/api/admin/overview', async (req, res) => {
  const expectedToken = process.env.ADMIN_TOKEN;
  const providedToken = req.header('x-admin-token');

  if (!expectedToken || providedToken !== expectedToken) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  try {
    const data = await getAdminOverview();
    return res.json({
      database: getDbMode(),
      counts: {
        appointments: data.appointments.length,
        leads: data.leads.length
      },
      ...data
    });
  } catch (err) {
    console.error('Admin overview error:', err);
    return res.status(500).json({ error: 'Unable to load overview.' });
  }
});

app.get('*', (_req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

initDatabase()
  .then((dbMode) => {
    app.listen(PORT, () => {
      console.log(`Atelier Vance Editorial running on http://localhost:${PORT} (DB: ${dbMode})`);
    });
  })
  .catch((err) => {
    console.error('Failed to initialize database:', err);
    process.exit(1);
  });
