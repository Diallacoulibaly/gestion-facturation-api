import { Workbook } from 'exceljs';
import { Paiement } from 'src/@commands/entities/paiement.entity';

export function ListePaiementsExcel(paiements: Paiement[], filtre): Workbook {
  const workbook = new Workbook();
  const sheet = workbook.addWorksheet('Paiements', {
    properties: { tabColor: { argb: 'A0C4FF' } },
  });

  // Titre principal
  sheet.getCell('A2').value = 'RAPPORT DES PAIEMENTS';
  sheet.mergeCells('A2:G2');
  sheet.getCell('A2').font = {
    name: 'Arial Narrow',
    size: 14,
    bold: true,
    color: { argb: '000020' },
  };
  sheet.getCell('A2').alignment = { horizontal: 'center', vertical: 'middle' };

  // Ligne debut des filtres appliquées
  let currentRow = 3;

  //
  sheet.getCell(`A${currentRow}`).value = 'Filtres appliqués';
  sheet.mergeCells(`A${currentRow}:G${currentRow}`);
  sheet.getCell(`A${currentRow}`).font = { bold: true, size: 12 };
  sheet.getCell(`A${currentRow}`).alignment = {
    horizontal: 'left',
    vertical: 'middle',
  };
  currentRow++;

  // Fonction pour l'ajout des filtres
  const addFiltreRow = (label: string, value: any) => {
    if (value !== undefined && value !== null && value !== '') {
      sheet.getCell(`A${currentRow}`).value = `${label} : ${value}`;
      sheet.mergeCells(`A${currentRow}:G${currentRow}`);
      sheet.getCell(`A${currentRow}`).font = { italic: true, size: 11 };
      sheet.getCell(`A${currentRow}`).alignment = {
        vertical: 'middle',
        horizontal: 'left',
      };
      currentRow++;
    }
  };

  // Affichage des filtres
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

  // addFiltreRow('Status', filtre.status || 'tout'); // Si besoin
  addFiltreRow('Mode de paiement', filtre.modePaiement || 'tout');

  // table paiement
  const startDataRow = currentRow + 1;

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
      montantRestant: montantRestant,
    };
  });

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

  // style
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
