function doPost(e) {
  var sheetId = "1sAqROVABKDnAZVa2ixdP3QtlFLb1fDoItvGnzVD56ag" ;
  var sheetName = "Absen harian";
  
  var ss = SpreadsheetApp.openById(sheetId);
  var sheet = ss.getSheetByName(sheetName);
  
  var nama = e.parameter.nama;
  var tanggal = e.parameter.tanggal;
  var jam = e.parameter.jam;
  
  // Menambahkan data baru ke spreadsheet
  sheet.appendRow([nama, kelas, tanggal, jam]);
  // URL Google Apps Script untuk mengirim data ke spreadsheet
const SCRIPT_URL = "https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec";
  return ContentService.createTextOutput("Data berhasil disimpan").setMimetype(ContentService.MimeType.TEXT);
}