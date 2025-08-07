import { Workbook } from 'exceljs';
import { Facture } from 'src/@commands/entities/facture.entity';

export function ListeFacturesExcel(factures: Facture[]): Workbook {
  const workbook = new Workbook();
  const sheet = workbook.addWorksheet('Factures', {
    properties: { tabColor: { argb: 'A0C4FF' } },
  });

  // Titre
  sheet.getCell('A2').value = 'RAPPORT DES FACTURES';
  sheet.mergeCells('A2:F2');
  sheet.getCell('A2').font = {
    name: 'Arial Narrow',
    size: 14,
    bold: true,
    color: { argb: '000020' },
  };
  sheet.getCell('A2').alignment = { horizontal: 'center', vertical: 'middle' };

  // Données
  const data = factures.map((f) => ({
    numfacture: f.numfacture,
    date: f.dateCreation.toISOString().split('T')[0],
    client: f.client?.nom || '',
    status: f.status.charAt(0).toUpperCase() + f.status.slice(1).toLowerCase(),
    montantTTC: f.montantTTC,
    montantPaye: f.montantPaye,
  }));

  sheet.addTable({
    name: 'FacturesData',
    ref: 'A4',
    headerRow: true,
    totalsRow: false,
    style: {
      theme: null,
      showRowStripes: true,
    },
    columns: [
      { name: 'Numéro', filterButton: true },
      { name: 'Date', filterButton: true },
      { name: 'Client', filterButton: true },
      { name: 'Statut', filterButton: true },
      { name: 'Montant TTC', filterButton: true },
      { name: 'Montant Payé', filterButton: true },
    ],
    rows: data.map((d) => Object.values(d)),
  });

  // Styles de colonnes
  sheet.columns.forEach((col, i) => {
    col.width = [20, 15, 25, 15, 15, 15][i];
  });

  // Bordures & styles
  const startRow = 4;
  const endRow = sheet.lastRow.number;

  for (let i = startRow; i <= endRow; i++) {
    const row = sheet.getRow(i);
    row.eachCell((cell) => {
      cell.border = {
        top: { style: 'thin' },
        left: { style: 'thin' },
        bottom: { style: 'thin' },
        right: { style: 'thin' },
      };
      cell.alignment = {
        vertical: 'middle',
        horizontal: 'center',
        wrapText: true,
      };

      if (i === startRow) {
        cell.font = { bold: true, name: 'Arial', size: 12 };
        cell.fill = {
          type: 'pattern',
          pattern: 'solid',
          fgColor: { argb: 'DCE6F1' },
        };
      }
    });
  }

  return workbook;
}
