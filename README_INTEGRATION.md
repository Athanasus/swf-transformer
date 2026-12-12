# Guide d’intégration & d’extension multi-cours — `swf-transformer`

Ce guide explique comment lancer le lecteur localement, l’intégrer proprement dans un site web existant sans conflit CSS, et exporter le prochain SWF (`1_translation_base_cours.swf`, 38 frames) sans écraser le cours « Mouvement de rotation » déjà reconstruit.

---

## 1. Lancement en local

Les modules ES natifs (`<script type="module">`) nécessitent un serveur HTTP local (l’ouverture directe en `file://` est bloquée par CORS dans les navigateurs).

Depuis la racine du dossier `swf-transformer/` :

```bash
# Option 1 : Python 3 (préinstallé sur macOS / Linux)
python3 -m http.server 8000

# Option 2 : Node.js (si installé)
npx serve -l 8000
```

Ouvrir ensuite dans le navigateur :
- `http://localhost:8000/`

---

## 2. Intégration dans un site web (isolation CSS complète via `<iframe>`)

L’intégration via `<iframe>` garantit une **isolation totale du CSS et du JS** : les styles de votre site n’affectent pas le lecteur et inversement.

### Exemple d’intégration responsive (HTML + CSS)

```html
<!-- À placer à l'endroit souhaité dans votre page -->
<div class="swf-course-embed">
  <iframe
    src="/cours/swf-transformer/index.html"
    title="Cours interactif — Mouvement de rotation"
    loading="lazy"
    allowfullscreen
  ></iframe>
</div>
```

```css
/* À ajouter dans la feuille de style de votre site */
.swf-course-embed {
  width: 100%;
  max-width: 980px;
  margin: 1.5rem auto;
  aspect-ratio: 4 / 3;
  min-height: 540px;
  border-radius: 16px;
  overflow: hidden;
  border: 1px solid #e2e8f0;
  box-shadow: 0 8px 24px rgba(15, 23, 42, 0.08);
  background: #f1f5f9;
}

.swf-course-embed iframe {
  width: 100%;
  height: 100%;
  border: 0;
  display: block;
}

@media (max-width: 640px) {
  .swf-course-embed {
    aspect-ratio: auto;
    min-height: 620px;
  }
}
```

### Déploiement statique
Il suffit de copier les éléments suivants sur votre hébergement (ex. dans `/cours/swf-transformer/`) :
- `index.html`
- `src/`

> Le dossier `swf-export/` n’a **pas** besoin d’être déployé en production : il sert uniquement de référence lors de la conversion.

### Préparation pour plusieurs cours (URL paramétrée)
Une fois le mode multi-cours activé, une seule installation suffira pour tous les modules :
- `src="/cours/swf-transformer/index.html?course=rotation"`
- `src="/cours/swf-transformer/index.html?course=translation"`
- Optionnel : `&embed=1` pour masquer l’en-tête externe du lecteur lorsque le titre est déjà affiché par votre page hôte.

---

## 3. Exporter `1_translation_base_cours.swf` (38 frames) avec JPEXS FFDec

Pour ne pas écraser l’export actuel de la rotation (`swf-export/1_translation_base_cours/`), exportez dans un dossier dédié : `swf-export/1_translation_base_cours_38f/`.

### Méthode A — Interface graphique FFDec (macOS)
1. Ouvrir **JPEXS Free Flash Decompiler** (`FFDec`).
2. `File` → `Open...` → sélectionner `swf-export/1_translation_base_cours.swf`.
3. Vérifier dans l’arborescence de gauche que le dossier `frames` contient bien **38 frames** (et les sprites `trans_mc`, `transcst_mc`, `transdif_mc`).
4. Cliquer sur **`Export selection`** (ou `File` → `Export all parts`).
5. Cocher les catégories utiles :
   - **Scripts** : `ActionScript` (`.as`)
   - **Texts** : `Plain text` (`.txt`)
   - **Shapes** : `SVG` (`.svg`)
   - **Frames** : `PNG` (`.png`)
   - **Sprites** : `PNG` (`.png`)
   - **Buttons** : `PNG` (`.png`)
   - **Fonts** : `TTF` (`.ttf`)
6. Choisir comme dossier de destination :
   `swf-export/1_translation_base_cours_38f/` (le créer si besoin).

### Méthode B — Ligne de commande FFDec (si la CLI est disponible)

```bash
mkdir -p swf-export/1_translation_base_cours_38f

# macOS (adapter le chemin selon votre installation de FFDec)
/Applications/FFDec.app/Contents/MacOS/ffdec \
  -format shape:svg,frame:png,sprite:png,button:png,text:plain,script:as,font:ttf \
  -export shape,frame,sprite,button,text,script,font \
  swf-export/1_translation_base_cours_38f \
  swf-export/1_translation_base_cours.swf
```

---

## 4. Architecture multi-cours recommandée

Pour accueillir `rotation`, `translation` puis d’autres modules SWF sans dupliquer le moteur :

```text
swf-transformer/
├── index.html                        # Charge le cours via ?course=rotation | ?course=translation (+ sélecteur optionnel)
├── README_INTEGRATION.md
├── swf-export/
│   ├── 1_translation_base_cours/     # Export actuel (29 frames — Rotation)
│   ├── 1_translation_base_cours_38f/ # Nouvel export (38 frames — Translation)
│   └── 1_translation_base_cours.swf
└── src/
    ├── core/
    │   ├── AnimationLoop.js          # Boucle rAF partagée
    │   └── SlideEngine.js            # Moteur de slides partagé
    ├── components/
    │   └── NavigationBar.js          # Barre de navigation partagée
    ├── styles/
    │   └── player.css                # Styles socles préfixés (.swf-player-*) pour éviter tout conflit
    ├── courses/
    │   ├── registry.js               # Catalogue { rotation, translation, ... } + chargement dynamique
    │   ├── rotation/                 # Slides, solidPath, SolidSceneSvg, ClockSvg, ComparisonView, styles dédiés
    │   └── translation/              # Slides (38f), scènes SVG de translation (trans_mc, transcst_mc, transdif_mc)
    └── main.js                       # Lit ?course=..., monte le cours choisi et gère ?embed=1
```

### Bonnes pratiques d’isolation CSS
- **En `<iframe>` (recommandé)** : isolation native garantie par le navigateur.
- **En intégration directe (si jamais besoin hors iframe)** : préfixer tous les sélecteurs du lecteur sous `.swf-player` et toutes les variables CSS sous `--swf-*` pour éviter toute collision avec les règles globales de votre site.
