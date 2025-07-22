import { Workbook } from 'exceljs';
import { Client } from 'src/@commands/entities/clients.entity';
import {
  setSheetSettings,
  setWorkbookSettings,
} from 'src/produit/utils/excel.util';

export function ListeClientExcel(list: Client[]): Workbook {
  const workbook = setWorkbookSettings(new Workbook());
  let sheet = workbook.addWorksheet('DATA', {
    properties: { tabColor: { argb: '446eb1' } },
  });
  //Affichage des données sur la fiche d'impression
  sheet = setSheetSettings(sheet, 'portrait', false);
  sheet.pageSetup.printTitlesRow = '1:4';
  const firstTableRowNum = 'A4';
  sheet.pageSetup.horizontalCentered = true;
  sheet.pageSetup.verticalCentered = false;

  let data: any = list;
  data = data?.map((el) => ({
    nom: el.nom || '',
    dateIns: el.dateIns || '',
    adresse: el.adresse || '',
    email: el.email || '',
    tel: el.tel || '',
  }));

  sheet.addTable({
    name: 'listData',
    ref: firstTableRowNum,
    headerRow: true,
    totalsRow: false,
    style: {
      theme: null,
      showRowStripes: false,
    },
    columns: Object.keys(data[0]).map((el) => ({
      name: el.replace('_', ' ').toUpperCase(),
      filterButton: el === 'etat' ? true : false,
    })),
    rows: data.map((el) => Object.values(el)),
  });

  // Applique une largeur personnalisée à chaque colonne (définie dans getWidth).

  sheet.columns.forEach((column, i) => {
    column.width = getWidth(i);
  });

  //  Appliquer styles uniquement sur la table (ligne4 la ou se trouve l'emplacement du tableau)
  const startRow = 4;
  const endRow = sheet.lastRow.number;

  for (let rowIndex = startRow; rowIndex <= endRow; rowIndex++) {
    const row = sheet.getRow(rowIndex);
    row.eachCell({ includeEmpty: true }, (cell) => {
      cell.border = {
        top: { style: 'thin' },
        left: { style: 'thin' },
        bottom: { style: 'thin' },
        right: { style: 'thin' },
      };

      // En-tête
      if (rowIndex === startRow) {
        cell.font = {
          name: 'Arial Narrow',
          size: 12,
          bold: true,
        };
        cell.fill = {
          type: 'pattern',
          pattern: 'solid',
          fgColor: { argb: 'E5E7E5' },
        };
        cell.alignment = {
          vertical: 'middle',
          horizontal: 'center',
          wrapText: true,
        };
      } else {
        // Données
        cell.font = {
          name: 'Arial Narrow',
          size: 12,
        };
        cell.alignment = {
          vertical: 'middle',
          horizontal: +cell.col === 5 ? 'right' : 'right',
          wrapText: true,
        };
      }
    });
  }

  // Titre
  sheet.getCell('A2').value = 'LISTE DES CLIENTS';
  sheet.mergeCells('A2:E2');
  sheet.getCell('A2').font = {
    name: 'Arial Narrow',
    color: { argb: '000020' },
    size: 14,
    bold: true,
  };
  sheet.getCell('A2').alignment = {
    wrapText: true,
    vertical: 'middle',
    horizontal: 'center',
  };

  return workbook;
}
//Fournit des largeurs fixes aux colonnes selon leur index
function getWidth(i: number): number {
  const widths: number[] = [20, 10, 20, 20, 20];
  return widths[i];
}
