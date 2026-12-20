import { state, callbacks } from '../config/state.js';
import { getProformaExactTotal } from '../canvas/proformaEngine.js';

export const openProfitModal = () => {
  const sym = state.companyConfig.currencySymbol || 'S/';
  let inv = 0;
  let ven = 0;
  let gan = 0;

  state.proformasList
    .filter((p) => p.status === 'Terminado')
    .forEach((p) => {
      const exactTotal = getProformaExactTotal(p);
      inv += parseFloat(p.cost || 0);
      ven += exactTotal;
      gan += exactTotal - parseFloat(p.cost || 0);
    });

  document.getElementById('m_inv').innerText = `${sym} ${inv.toFixed(2)}`;
  document.getElementById('m_ven').innerText = `${sym} ${ven.toFixed(2)}`;
  document.getElementById('m_gan').innerText = `${sym} ${gan.toFixed(2)}`;
  document.getElementById('profitModal')?.classList.remove('hidden');
  callbacks.refreshIcons();
};

export const closeProfitModal = () => {
  document.getElementById('profitModal')?.classList.add('hidden');
};