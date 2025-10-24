
import https from 'https';
import fs from 'fs';
import path from 'path';
import express from 'express';
import bodyParser from 'body-parser';
import Database from 'better-sqlite3';
import { PDFDocument, StandardFonts } from 'pdf-lib';

const app = express();
app.use(bodyParser.json({ limit: '10mb' }));

const DATA_DIR = path.join(process.cwd(), 'data');
const DB_PATH = path.join(DATA_DIR, 'neuroconsulta.db');
const db = new Database(DB_PATH);

function ensureDirs(){
  const gen = path.join(process.cwd(), 'generated');
  if(!fs.existsSync(gen)) fs.mkdirSync(gen, { recursive: true });
  const patients = path.join(process.cwd(), 'data', 'pacientes');
  if(!fs.existsSync(patients)) fs.mkdirSync(patients, { recursive: true });
}
ensureDirs();

app.get('/api/status', (req, res) => res.json({ ok:true, service:'NeuroConsulta HTTPS Backend (sandbox PayPhone)' }));

app.post('/api/payments/payphone/create', (req, res) => {
  const { patient_id, amount, description } = req.body || {};
  const created_at = new Date().toISOString();
  const stmt = db.prepare('INSERT INTO payments (patient_id, amount, method, status, created_at) VALUES (?,?,?,?,?)');
  const info = stmt.run(patient_id || 1, amount || 0, 'payphone_sandbox', 'created', created_at);
  const paymentId = info.lastInsertRowid;
  db.prepare('UPDATE payments SET status=? WHERE id=?').run('paid', paymentId);

  (async ()=>{
    const pdfDoc = await PDFDocument.create();
    const page = pdfDoc.addPage([595,842]);
    const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
    page.drawText('NeuroConsulta Online', { x: 50, y: 780, size: 16, font });
    page.drawText('Dr. Nestor J. Palma Moreno', { x: 50, y: 760, size: 12, font });
    page.drawText('Paciente: Paciente de prueba   Edad: 40', { x: 50, y: 740, size: 11, font });
    page.drawText('Diagnóstico (CIE-10): G93.4', { x: 50, y: 720, size: 11, font });
    page.drawText('Prescripción:', { x: 50, y: 700, size: 12, font });
    page.drawText('Paracetamol 500 mg cada 8 h por 5 días', { x: 50, y: 680, size: 10, font, maxWidth: 500 });
    page.drawText('______________________________', { x: 50, y: 120, size: 12, font });
    page.drawText('Dr. Nestor J. Palma Moreno', { x: 50, y: 100, size: 10, font });
    const pdfBytes = await pdfDoc.save();
    const filename = 'receta_sandbox_' + Date.now() + '.pdf';
    fs.writeFileSync(path.join(process.cwd(), 'generated', filename), pdfBytes);
    db.prepare('INSERT INTO prescriptions (patient_id,doctor_id,diagnosis,content,filename,signed) VALUES (?,?,?,?,?,?)')
      .run(1, 1, 'G93.4', 'Paracetamol 500 mg cada 8 h por 5 días', filename, 0);
  })();

  res.json({ ok:true, paymentId, status:'paid', message:'Sandbox payment simulated and prescription generated.' });
});

app.use('/generated', express.static(path.join(process.cwd(), 'generated')));
app.use('/', express.static(path.join(process.cwd(), '..', 'frontend')));

const certPath = path.join(process.cwd(), 'cert', 'server.crt');
const keyPath = path.join(process.cwd(), 'cert', 'server.key');
const port = process.env.PORT || 3443;
if(fs.existsSync(certPath) && fs.existsSync(keyPath)){
  const options = { cert: fs.readFileSync(certPath), key: fs.readFileSync(keyPath) };
  https.createServer(options, app).listen(port, ()=> console.log('NeuroConsulta HTTPS server listening on https://localhost:' + port));
} else {
  const http = await import('http');
  const server = http.createServer(app);
  server.listen(port, ()=> console.log('NeuroConsulta HTTP server listening on http://localhost:' + port));
}
