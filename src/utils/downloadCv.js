export async function downloadCv(language = 'fr') {
  const link = document.createElement('a');
  link.href = '/Fatima-Ezzahra-El-Gharad-CV.pdf';
  link.download = 'Fatima-Ezzahra-El-Gharad-CV.pdf';
  document.body.appendChild(link);
  link.click();
  link.remove();
}
