function suivie_eleve()
{
   num_image = "000" + (this._currentframe - 10);
   num_image = num_image.substr(num_image.length - 3,3);
   chaine_note = "00" + note;
   chaine_note = chaine_note.substr(chaine_note.length - 2,2);
   System.setClipboard(num_image + "#" + chaine_note + "#" + scene);
}
note = 20;
scene = "unique";
suivie_eleve();
