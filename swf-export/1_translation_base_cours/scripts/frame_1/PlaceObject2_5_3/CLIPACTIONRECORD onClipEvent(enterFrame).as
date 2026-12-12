onClipEvent(enterFrame){
   _level0.temoin = "Chargement en cours...  " add Math.round(_level0.getBytesLoaded() / _level0.getBytesTotal() * 100) add "%";
   _level0.K = Math.round(_level0.getBytesLoaded() / 1000) add " K";
   _level0.t = Math.round(_level0.getBytesTotal() / 1000) add " K";
   setProperty(this, _xscale, Number(_level0.getBytesLoaded() / _level0.getBytesTotal() * 100));
   if(Number(_level0.getBytesLoaded()) >= Number(_level0.getBytesTotal()))
   {
      tellTarget("_level0")
      {
         play();
      }
   }
}
