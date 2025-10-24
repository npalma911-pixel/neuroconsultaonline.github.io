
import Database from 'better-sqlite3';
import fs from 'fs';
const dbFile = './data/neuroconsulta.db';
if (fs.existsSync(dbFile)) fs.unlinkSync(dbFile);
const db = new Database(dbFile);
db.exec(`
CREATE TABLE doctors (id INTEGER PRIMARY KEY, username TEXT, name TEXT, phone TEXT, email TEXT, password TEXT);
CREATE TABLE patients (id INTEGER PRIMARY KEY, name TEXT, age INTEGER, phone TEXT, email TEXT);
CREATE TABLE appointments (id INTEGER PRIMARY KEY, patient_id INTEGER, doctor_id INTEGER, datetime TEXT, type TEXT, notes TEXT);
CREATE TABLE prescriptions (id INTEGER PRIMARY KEY, patient_id INTEGER, doctor_id INTEGER, diagnosis TEXT, content TEXT, filename TEXT, signed INTEGER DEFAULT 0);
CREATE TABLE payments (id INTEGER PRIMARY KEY, patient_id INTEGER, amount REAL, method TEXT, status TEXT, created_at TEXT);
`);
const insertDoctor = db.prepare('INSERT INTO doctors (username,name,phone,email,password) VALUES (?,?,?,?,?)');
insertDoctor.run('drpalma','Dr. Néstor J. Palma Moreno','+593992733776','neuroconsultaonline@gmail.com','Neuro123!');
const insertPatient = db.prepare('INSERT INTO patients (name,age,phone,email) VALUES (?,?,?,?)');
insertPatient.run('Paciente de prueba',40,'+593999999999','paciente.prueba@example.com');
console.log('Database initialized at', dbFile);
