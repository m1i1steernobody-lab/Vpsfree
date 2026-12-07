import { appRoot } from '@prisma/composer';
import web from './src/service.js';

export default appRoot('vpsfree', ({ provision }) => {
  provision(web);
});
