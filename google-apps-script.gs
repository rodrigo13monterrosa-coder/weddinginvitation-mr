/**
 * GOOGLE APPS SCRIPT — RSVP MELISSA & RODRIGO
 *
 * Antes de desplegar:
 * 1. Abre la hoja de Google Sheets donde quieres guardar las respuestas.
 * 2. Extensiones > Apps Script.
 * 3. Borra el contenido que aparezca y pega este código.
 * 4. Guarda el proyecto.
 *
 * El formulario enviará:
 * Fecha y hora | Nombre | Email | Asistencia | Restricción alimentaria
 */

const SHEET_NAME = 'RSVP';

function doPost(e) {
  try {
    const sheet = SpreadsheetApp
      .getActiveSpreadsheet()
      .getSheetByName(SHEET_NAME);

    if (!sheet) {
      throw new Error('No existe una pestaña llamada "' + SHEET_NAME + '".');
    }

    const name = (e.parameter.name || '').trim();
    const email = (e.parameter.email || '').trim();
    const attendance = (e.parameter.attendance || '').trim();
    const diet = (e.parameter.diet || '').trim();

    if (!name || !email || !attendance) {
      throw new Error('Faltan datos obligatorios.');
    }

    sheet.appendRow([
      new Date(),
      name,
      email,
      attendance,
      diet
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({
        success: true,
        message: 'RSVP recibido'
      }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({
        success: false,
        message: error.message
      }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet() {
  return ContentService
    .createTextOutput('RSVP de Melissa & Rodrigo activo.')
    .setMimeType(ContentService.MimeType.TEXT);
}
