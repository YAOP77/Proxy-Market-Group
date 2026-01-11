# 📧 Configuration EmailJS - Guide Complet

## Pourquoi EmailJS ?

**EmailJS** est la solution recommandée car :
- ✅ **Pas besoin de backend** - Fonctionne directement depuis le frontend
- ✅ **Gratuit** jusqu'à 200 emails/mois (plan gratuit)
- ✅ **Facile à configurer** - 5 minutes suffisent
- ✅ **Sécurisé** - Les clés sont stockées dans des variables d'environnement
- ✅ **Déjà intégré** dans le projet

## 🚀 Étapes de Configuration

### Étape 1 : Créer un compte EmailJS

1. Allez sur [https://www.emailjs.com/](https://www.emailjs.com/)
2. Cliquez sur **"Sign Up"** (Inscription gratuite)
3. Créez votre compte avec votre email

### Étape 2 : Connecter un Service Email

1. Dans le dashboard EmailJS, allez dans **"Email Services"**
2. Cliquez sur **"Add New Service"**
3. Choisissez votre fournisseur email :
   - **Gmail** (recommandé pour commencer)
   - **Outlook**
   - **Yahoo**
   - Ou un autre service SMTP
4. Suivez les instructions pour connecter votre compte email
5. Notez le **Service ID** (ex: `service_xxxxx`)

### Étape 3 : Créer un Template d'Email

1. Allez dans **"Email Templates"**
2. Cliquez sur **"Create New Template"**
3. Utilisez ce template de base :

```
Sujet : Nouveau message de contact - Proxy Market Group

Bonjour,

Vous avez reçu un nouveau message depuis le formulaire de contact du site Proxy Market Group.

Nom : {{from_name}}
Email : {{from_email}}

Message :
{{message}}

---
Ce message a été envoyé depuis le formulaire de contact du site web.
```

4. **Important** : Les noms des variables doivent correspondre aux `name` des champs du formulaire :
   - `{{from_name}}` correspond au champ `name`
   - `{{from_email}}` correspond au champ `email`
   - `{{message}}` correspond au champ `message`

5. Notez le **Template ID** (ex: `template_xxxxx`)

### Étape 4 : Récupérer la Public Key

1. Allez dans **"Account"** > **"General"**
2. Trouvez la section **"API Keys"**
3. Copiez votre **Public Key** (ex: `xxxxxxxxxxxxx`)

### Étape 5 : Configurer les Variables d'Environnement

1. À la racine du projet, créez un fichier `.env` (copiez `.env.example`)
2. Remplissez les valeurs :

```env
REACT_APP_EMAILJS_SERVICE_ID=service_xxxxx
REACT_APP_EMAILJS_TEMPLATE_ID=template_xxxxx
REACT_APP_EMAILJS_PUBLIC_KEY=xxxxxxxxxxxxx
```

3. **Important** : Redémarrez le serveur de développement après avoir créé/modifié le fichier `.env`

```bash
# Arrêtez le serveur (Ctrl+C) puis relancez
npm start
```

## ✅ Vérification

Une fois configuré :

1. Remplissez le formulaire de contact sur le site
2. Cliquez sur "Envoyer le message"
3. Vous devriez voir un message de succès
4. Vérifiez votre boîte email (celle connectée à EmailJS)

## 🔒 Sécurité

- ⚠️ **Ne commitez JAMAIS** le fichier `.env` dans Git
- ✅ Le fichier `.env` est déjà dans `.gitignore`
- ✅ Les clés sont publiques mais limitées par EmailJS
- ✅ En production, configurez les variables d'environnement sur votre plateforme d'hébergement

## 🆘 Dépannage

### Le message ne s'envoie pas

1. Vérifiez que les variables d'environnement sont bien définies
2. Vérifiez la console du navigateur pour les erreurs
3. Vérifiez que les noms des variables dans le template EmailJS correspondent aux `name` des champs
4. Vérifiez que votre compte EmailJS est actif

### Erreur "Invalid template ID"

- Vérifiez que le Template ID est correct
- Vérifiez que le template est bien publié dans EmailJS

### Erreur "Invalid service ID"

- Vérifiez que le Service ID est correct
- Vérifiez que le service email est bien connecté et actif

## 📊 Limites du Plan Gratuit

- **200 emails/mois** (suffisant pour la plupart des sites)
- Si vous dépassez, vous pouvez passer au plan payant ou utiliser une alternative

## 🔄 Alternative : Backend Simple (Optionnel)

Si vous préférez un backend, vous pouvez créer un script Node.js simple avec Nodemailer. Mais EmailJS est plus simple et suffisant pour la plupart des cas.

---

**Besoin d'aide ?** Consultez la documentation officielle : [https://www.emailjs.com/docs/](https://www.emailjs.com/docs/)
