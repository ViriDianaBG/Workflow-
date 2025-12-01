# ⚡ Quick Start - GitHub Upload

**5 Minuten zum Upload auf GitHub!**

## 📋 Voraussetzungen

- [ ] Git installiert? Test: `git --version`
- [ ] GitHub-Account? [Registrieren](https://github.com/join)
- [ ] Terminal geöffnet

---

## 🚀 Schritt-für-Schritt (Copy & Paste)

### 1️⃣ Terminal öffnen und zu deinem Projekt navigieren

```bash
cd /pfad/zu/deinem/projekt
```

### 2️⃣ Git initialisieren

```bash
git init
git add .
git commit -m "Initial commit: Design Monitoring System Frontend"
```

✅ **Erwartete Ausgabe:** Liste mit allen hinzugefügten Dateien

### 3️⃣ GitHub Repository erstellen

1. Öffne: [github.com/new](https://github.com/new)
2. Fülle aus:
   - **Repository name:** `design-monitoring-frontend`
   - **Description:** `Rollenbasiertes Design-Überwachungssystem`
   - **Visibility:** 🔒 Private (empfohlen)
   - ❌ **NICHT** ankreuzen: "Add a README file"
3. Klicke **"Create repository"**

### 4️⃣ Mit GitHub verbinden

**WICHTIG:** Ersetze `USERNAME` mit deinem GitHub-Benutzernamen!

```bash
git remote add origin https://github.com/USERNAME/design-monitoring-frontend.git
git branch -M main
```

### 5️⃣ Hochladen

```bash
git push -u origin main
```

**Beim ersten Mal:**
- Username: Dein GitHub-Username
- Password: ⚠️ **NICHT** dein GitHub-Passwort!

#### Personal Access Token erstellen (als Passwort):

1. GitHub → [Settings](https://github.com/settings/tokens) → Developer settings
2. Personal access tokens → Tokens (classic) → Generate new token
3. Name: `Design Monitoring Upload`
4. Expiration: 90 days
5. Scopes: ✅ **repo** (alle Checkboxen)
6. Generate token
7. **Token kopieren** (wird nur einmal angezeigt!)
8. Verwende diesen Token als Passwort

---

## ✅ Fertig!

Dein Code ist jetzt auf GitHub! 🎉

**Repository-URL:** `https://github.com/USERNAME/design-monitoring-frontend`

---

## 🔄 Zukünftige Updates hochladen

```bash
# Änderungen anzeigen
git status

# Alle Änderungen hinzufügen
git add .

# Commit erstellen
git commit -m "Beschreibung der Änderung"

# Hochladen
git push
```

---

## 📚 Weitere Dokumentation

| Datei | Inhalt |
|-------|--------|
| `GITHUB_READY.md` | Komplette Zusammenfassung aller Vorbereitungen |
| `UPLOAD_ANLEITUNG.md` | Detaillierte Anleitung mit Troubleshooting |
| `README.md` | Projekt-Dokumentation |
| `BACKEND.md` | Backend-Integration Guide |
| `DEPLOYMENT.md` | Production-Deployment Anleitungen |

---

## 🆘 Probleme?

### "Authentication failed"
→ Personal Access Token erstellen (siehe oben)

### "Repository already exists"
→ Remote URL ändern:
```bash
git remote set-url origin https://github.com/USERNAME/NEUER-NAME.git
```

### Token vergessen?
→ Neuen Token erstellen (siehe oben)

---

## 🎯 Was jetzt?

1. ✅ **README auf GitHub prüfen** - Ist alles korrekt?
2. ✅ **Description hinzufügen** - Repository-Settings
3. ✅ **Team einladen** - Settings → Collaborators
4. ✅ **Backend planen** - Siehe `BACKEND.md`
5. ✅ **Deployment** - Siehe `DEPLOYMENT.md`

---

**Los geht's! 🚀**
