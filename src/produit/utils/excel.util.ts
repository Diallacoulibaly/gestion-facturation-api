// import { format } from 'date-fns';
// import { Workbook, Worksheet } from 'exceljs';
// import { FiltreWrapper } from '../wrapper/filtre.wrapper';

import { Workbook, Worksheet } from 'exceljs';

export function setWorkbookSettings(workbook: Workbook): Workbook {
  workbook.created = new Date();
  workbook.modified = new Date();
  return workbook;
}
export function setSheetSettings(
  sheet: Worksheet,
  orientation: any = 'portrait',
  fitToPage = false,
): Worksheet {
  sheet.pageSetup.margins = {
    left: 0.3,
    right: 0.3,
    top: 0.35,
    bottom: 0.75,
    header: 0.3,
    footer: 0.3,
  };
  sheet.pageSetup.fitToPage = fitToPage;
  sheet.pageSetup.orientation = orientation; //'portrait' | 'landscape'

  return sheet;
}
