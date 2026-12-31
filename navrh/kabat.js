// Síť Hrobníka převedená z A-pózy do souřadnic kloubů hry.
// Data držíme mimo úvodní balík. Dokud nejsou připravena, kreslí se původní tělo.
import {rozbal} from './sit.js';
import sit from './sitHrobnika.js';
import barva from './barvaHrobnika.js';
import relief from './normalyHrobnika.js';

export const nacti=O=>rozbal(O,sit,barva,relief);
