import { appRoot } from '@prisma/composer';
import xhttpService from './src/xhttp/service.ts';

export default appRoot('pwabui', ({ provision }) => {
  provision(xhttpService);
});
