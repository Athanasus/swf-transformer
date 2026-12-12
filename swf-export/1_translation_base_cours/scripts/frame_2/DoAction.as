System.setClipboard("000#20#intro");
pass_pdf = 0;
var mon_cm = new ContextMenu();
mon_cm.builtInItems.quality = false;
mon_cm.builtInItems.print = false;
mon_cm.builtInItems.play = false;
mon_cm.builtInItems.rewind = false;
mon_cm.builtInItems.forward_back = false;
mon_cm.builtInItems.loop = false;
_root.menu = mon_cm;
monEcouteur = new Object();
monEcouteur.onKeyDown = function()
{
   if(Key.getAscii() == 102 and pass_pdf == 0)
   {
      pass_pdf = 1;
   }
   else if(Key.getAscii() == 105 and pass_pdf == 1)
   {
      pass_pdf = 2;
   }
   else if(Key.getAscii() == 103 and pass_pdf == 2)
   {
      pass_pdf = 3;
   }
   else if(Key.getAscii() == 101 and pass_pdf == 3)
   {
      pass_pdf = 0;
      num_image_fait += 1;
      num_quest = test_triche;
      nb_quest += 10;
      note = 0;
      play();
   }
   else
   {
      pass_pdf = 0;
   }
};
Key.addListener(monEcouteur);
