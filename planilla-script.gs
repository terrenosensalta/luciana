/**
 * Conecta los juegos de Luciana con esta planilla.
 * Pegar en: Extensiones > Apps Script, y publicar como "Aplicación web".
 * - Pestaña "Resultados": una fila por cada respuesta (bien o a intentar), de todos los juegos.
 * - Pestaña "Resumen": totales por actividad y por día (se calculan solos).
 * - Pestaña "Progreso": una fila por juego con la copia de sus avances, para recuperarlos en otro celular.
 *   Juegos: escuela, primergrado, familias, ropero.
 */
const ZONA = 'America/Argentina/Salta';

function preparar_(ss) {
  let res = ss.getSheetByName('Resultados');
  if (!res) {
    res = ss.getSheets()[0].getLastRow() === 0 ? ss.getSheets()[0].setName('Resultados') : ss.insertSheet('Resultados');
    res.appendRow(['Fecha', 'Hora', 'Actividad', 'Resultado', 'Detalle', 'Estrellas']);
    res.getRange('A1:F1').setFontWeight('bold').setBackground('#FFF4D6');
    res.setFrozenRows(1);
    res.setColumnWidth(3, 220); res.setColumnWidth(5, 380);
  }
  if (!ss.getSheetByName('Resumen')) {
    const r = ss.insertSheet('Resumen');
    r.getRange('A1').setValue('Por actividad').setFontWeight('bold');
    r.getRange('A2').setFormula('=IFERROR(QUERY(Resultados!A:F,"select C, count(C) where C is not null group by C pivot D label C \'Actividad\'",1),"Todavía no hay resultados")');
    r.getRange('F1').setValue('Por día').setFontWeight('bold');
    r.getRange('F2').setFormula('=IFERROR(QUERY(Resultados!A:F,"select A, count(A) where A is not null group by A pivot D label A \'Fecha\'",1),"")');
    r.setColumnWidth(1, 220);
  }
  if (!ss.getSheetByName('Progreso')) {
    const p = ss.insertSheet('Progreso');
    p.getRange('A1:D1').setValues([['Juego', 'Último guardado', 'Estrellas', 'Datos (no editar)']]).setFontWeight('bold').setBackground('#FFF4D6');
    p.setFrozenRows(1);
    p.setColumnWidth(1, 120); p.setColumnWidth(2, 150);
  }
}

// Lee la pestaña Progreso: { juego: { guardado, datos } }
function leerProgreso_(ss) {
  const p = ss.getSheetByName('Progreso'), out = {};
  const filas = p.getLastRow() > 1 ? p.getRange(2, 1, p.getLastRow() - 1, 4).getDisplayValues() : [];
  filas.forEach(([app, guardado, , txt]) => {
    if (!app) return;
    try { out[app] = { guardado: guardado, datos: txt ? JSON.parse(txt) : null }; } catch (e) { out[app] = { guardado: guardado, datos: null }; }
  });
  return out;
}

function responder_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function doGet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  preparar_(ss);
  const apps = leerProgreso_(ss), esc = apps.escuela || {};
  // "guardado" y "datos" sueltos son los de Escuela, como antes
  return responder_({ ok: true, url: ss.getUrl(), guardado: esc.guardado || '', datos: esc.datos || null, apps: apps });
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    preparar_(ss);
    const body = JSON.parse(e.postData.contents);
    const app = String(body.app || 'escuela').replace(/[^\w-]/g, '').slice(0, 30) || 'escuela';
    const filas = (body.resultados || []).map(r => {
      const d = new Date(r.t);
      return [Utilities.formatDate(d, ZONA, 'dd/MM/yyyy'), Utilities.formatDate(d, ZONA, 'HH:mm'), r.a, r.ok ? '✅ Bien' : '❌ A intentar', r.d || '', r.s];
    });
    if (filas.length) {
      const res = ss.getSheetByName('Resultados');
      res.getRange(res.getLastRow() + 1, 1, filas.length, 6).setNumberFormat('@').setValues(filas);
    }
    if (body.progreso) {
      const p = ss.getSheetByName('Progreso');
      const apps = p.getLastRow() > 1 ? p.getRange(2, 1, p.getLastRow() - 1, 1).getValues().map(r => r[0]) : [];
      const i = apps.indexOf(app), fila = i >= 0 ? i + 2 : p.getLastRow() + 1;
      p.getRange(fila, 1, 1, 4).setNumberFormat('@').setValues([[app, Utilities.formatDate(new Date(), ZONA, 'dd/MM/yyyy HH:mm'), String(body.progreso.stars || 0), JSON.stringify(body.progreso)]]);
    }
    return responder_({ ok: true, guardadas: filas.length });
  } finally {
    lock.releaseLock();
  }
}
