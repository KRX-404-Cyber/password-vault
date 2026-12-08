# 🔐 KRX_404 — Password Vault

> **Ton coffre-fort de mots de passe, chiffré dans ton navigateur. Rien n'est envoyé, rien n'est stocké ailleurs.**

Un seul mot de passe maître à retenir. Tout le reste est chiffré et rangé dans ton coffre.

**Par KRX_404** — *Dans l'ombre, je construis ma force. Le sommet, rien de moins.*

---

## 🎯 C'est quoi ?

Une page web qui garde tous tes mots de passe en sécurité :

- **Un mot de passe maître** pour ouvrir le coffre
- **Ajouter** un site + identifiant + mot de passe
- **Rechercher**, **voir**, **copier**, **supprimer** tes entrées
- **Générateur** de mot de passe fort (16 caractères)
- **Exporter / importer** une sauvegarde chiffrée (fichier JSON)

---

## 🔒 Sécurité — comment ça marche vraiment

- **Chiffrement AES-256-GCM** : tes mots de passe sont chiffrés avec une clé de 256 bits.
- **Clé dérivée PBKDF2** (200 000 itérations, SHA-256) à partir de ton mot de passe maître : même un mot de passe maître moyen devient une clé très dure à casser.
- **100% dans le navigateur** : le chiffrement, le déchiffrement et le stockage se font en local (`localStorage`). Aucun serveur, aucun envoi, aucun compte.
- **Si tu oublies ton mot de passe maître, ton coffre est perdu.** C'est le prix de la vraie sécurité : personne — même pas moi — ne peut le récupérer. Choisis un mot de passe maître fort et retiens-le.

Vérifie toi-même : ouvre `script.js`, il n'y a aucun `fetch`, aucun envoi réseau.

---

## 🚀 Utiliser

### En local

```bash
git clone https://github.com/KRX-404-Cyber/password-vault.git
cd password-vault
# ouvre index.html dans ton navigateur
```

### En ligne (Vercel)

1. Va sur [vercel.com](https://vercel.com)
2. Connecte-toi avec **GitHub** (compte KRX-404-Cyber)
3. **Import** le dépôt `KRX-404-Cyber/password-vault`
4. Réglages par défaut (site statique, pas de build) et **Deploy**

---

## 📁 Structure

```
password-vault/
├── index.html   # La page : écran verrouillé + coffre
├── style.css    # Design noir / vert / rose KRX_404, motion
├── script.js    # Chiffrement AES-GCM, PBKDF2, coffre local
└── README.md    # Ce fichier
```

## 🔮 Prochaines idées

- [ ] Verrouillage automatique après 5 minutes sans activité
- [ ] Score de force pour chaque mot de passe stocké
- [ ] Détection des mots de passe réutilisés
- [ ] Export en CSV chiffré

## 👤 Auteur

**KRX_404** — https://github.com/KRX-404-Cyber

⚖️ **Légalité d'abord** — labs et scopes autorisés uniquement. Je protège, je ne détruis pas.
