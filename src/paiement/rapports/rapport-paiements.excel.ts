import { Workbook } from 'exceljs';
import { Paiement } from 'src/@commands/entities/paiement.entity';

export function ListePaiementsExcel(paiements: Paiement[]): Workbook {
  const workbook = new Workbook();
  const sheet = workbook.addWorksheet('Paiements', {
    properties: { tabColor: { argb: 'A0C4FF' } },
  });

  // Titre
  sheet.getCell('A2').value = 'RAPPORT DES PAIEMENTS';
  sheet.mergeCells('A2:G2');
  sheet.getCell('A2').font = {
    name: 'Arial Narrow',
    size: 14,
    bold: true,
    color: { argb: '000020' },
  };
  sheet.getCell('A2').alignment = { horizontal: 'center', vertical: 'middle' };

  //
  const data = paiements.map((f) => {
    const montantRestant = f.facture.montantTTC - f.montantPaye;
    return {
      numfacture: f.facture.numfacture,
      modePaiement:
        f.modePaiement.charAt(0).toUpperCase() +
        f.modePaiement.slice(1).toLowerCase(),
      datePaiement: f.datePaiement.toISOString().split('T')[0],
      client: f.facture.client?.nom || '',
      montantTTC: f.facture.montantTTC,
      montantPaye: f.montantPaye,
      montantRestant: f.facture.montantRestant,
    };
  });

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
      { name: 'Num Facture', filterButton: true },
      { name: 'Mode de paiement', filterButton: true },
      { name: 'Date', filterButton: true },
      { name: 'Client', filterButton: true },
      { name: 'Montant TTC', filterButton: true },
      { name: 'Montant Payé', filterButton: true },
      { name: 'Montant Restant', filterButton: true },
    ],
    rows: data.map((d) => Object.values(d)),
  });

  //
  sheet.columns.forEach((col, i) => {
    col.width = [15, 20, 15, 25, 15, 15, 18][i];
  });

  //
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
