# Taux fixe ou variable? — Yannick Charette

Le site https://taux-yannickcharette.vercel.app reprend les huit
étapes, les libellés, la validation et le moteur de décision déterministe de
l'outil de Suna Films Media pour les questions sur le revenu, réaction à une hausse de 200 $/mois,
horizon, propriété, apport, dettes, échéancier, coordonnées.

À l’étape 7, « Plus de 9 mois » affiche un avis avant les coordonnées et sur
le résultat. Le visiteur peut continuer ou modifier son choix. L’échéancier
détermine la priorité du suivi sans modifier le score. « 6 à 9 mois » inclut
exactement neuf mois et ne déclenche aucun avis.

## Démarrage

```sh
npm ci
npm run dev
npm run build
```

## Flux
Accueil → quiz → API de validation et calcul → résultat personnalisé →
coordonnées du courtier.

Le score de risque est calculé par le moteur original (0–80), puis normalisé
pour la jauge. Le score ne dépend pas des taux de marché et n'est pas une
approbation de crédit. L'explication peut fonctionner localement sans clé IA.

## Isolation des intégrations

Par défaut, le site est en mode démonstration. Les coordonnées fictives peuvent
être utilisées pour tester le formulaire. Aucun prospect n'est envoyé au CRM,
aucun pixel Meta ni Clarity n'est injecté et aucun appel IA externe n'est fait.
L'API n'enregistre pas de coordonnées. Le résultat reste dans la session du
navigateur, sans courriel ni téléphone. Aucun taux de marché fictif n'est affiché.

Pour un lancement commercial, confirmer la destination du CRM, les paramètres
de consentement et de suivi, puis configurer les variables suivantes dans Vercel, dont
`ENABLE_LIVE_INTEGRATIONS=true`, `NEXT_PUBLIC_ENABLE_LIVE_INTEGRATIONS=true`,
`CRM_WEBHOOK_URL`, `ANTHROPIC_API_KEY` / `ANTHROPIC_MODEL` et, si autorisés,
`NEXT_PUBLIC_META_PIXEL_ID`, `META_CAPI_TOKEN`, `NEXT_PUBLIC_CLARITY_ID`.
Les secrets ne doivent jamais être commités.

Les coordonnées publiques du courtier restent dans `src/lib/config.ts`.
