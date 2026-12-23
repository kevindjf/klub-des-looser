# Klub des Looser

Un skin pour l'app Claude (bureau et mobile), inspiré du maillot e-sport de l'équipe Klub des Looser : fond noir, coups de pinceau magenta et jaunes, logo en filigrane et messages posés sur un trait de peinture.

Le skin s'applique tout seul au démarrage d'une session Claude Code et force le mode sombre. Il ne change rien dans le terminal ni dans VS Code.

## Installation

Dans une session Claude Code ouverte dans un terminal :

```text
/plugin install klub-des-looser --marketplace kevindjf/klub-des-looser
```

Depuis un shell :

```bash
claude plugin install klub-des-looser --marketplace kevindjf/klub-des-looser
```

Dans l'app de bureau : **+** à côté de la zone de saisie, puis **Plugins**, **Add marketplace** avec `kevindjf/klub-des-looser`, puis **Add plugin**.

## Réglages

Dans `hooks/register.tsx`, `glass.opacity` règle la visibilité du décor : plus la valeur est basse, plus les pinceaux ressortent.
