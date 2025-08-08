import { Workbook } from 'exceljs';
import { Facture } from 'src/@commands/entities/facture.entity';

export function ListeFacturesExcel(factures: Facture[], filtre): Workbook {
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

  let currentRow = 3;
  sheet.getCell(`A${currentRow}`).value = 'Filtres appliqués';
  sheet.mergeCells(`A${currentRow}:G${currentRow}`);
  sheet.getCell(`A${currentRow}`).font = { bold: true, size: 12 };
  sheet.getCell(`A${currentRow}`).alignment = {
    horizontal: 'left',
    vertical: 'middle',
  };
  currentRow++;
  //affichage des filtres
  const addFiltreRow = (label: string, value: any) => {
    if (value !== undefined && value !== null && value !== '') {
      sheet.getCell(`A${currentRow}`).value = `${label} : ${value}`;
      sheet.mergeCells(`A${currentRow}:F${currentRow}`);
      sheet.getCell(`A${currentRow}`).font = {
        name: 'Calibri',
        italic: false,
        size: 11,
        bold: false,
      };
      sheet.getCell(`A${currentRow}`).alignment = {
        vertical: 'middle',
        horizontal: 'left',
      };
      currentRow++;
    }
  };

  addFiltreRow('Client', filtre.clientNom || 'tout');
  addFiltreRow(
    'Date début',
    filtre.dateDebut
      ? new Date(filtre.dateDebut).toISOString().split('T')[0]
      : '',
  );

  addFiltreRow(
    'Date fin',
    filtre.dateFin ? new Date(filtre.dateFin).toISOString().split('T')[0] : '',
  );

  addFiltreRow('Statut', filtre.status || 'tout');

  const startDataRow = currentRow + 1;

  //
  const data = factures.map((f) => ({
    numfacture: f.numfacture,
    date: f.dateCreation.toISOString().split('T')[0],
    client: f.client?.nom || '',
    status: f.status
      ? f.status.charAt(0).toUpperCase() + f.status.slice(1).toLowerCase()
      : '',
    montantTTC: f.montantTTC,
    montantPaye: f.montantPaye,
  }));

  // tableau excel
  sheet.addTable({
    name: 'FacturesData',
    ref: `A${startDataRow}`,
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

  sheet.columns.forEach((col, i) => {
    col.width = [20, 15, 25, 15, 15, 15][i];
  });

  const endRow = sheet.lastRow.number;

  for (let i = startDataRow; i <= endRow; i++) {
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

      if (i === startDataRow) {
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
