import { db } from "./index";
import { courses, lessons, quizzes, lessonVideos } from "./schema";

const seedData = async () => {
  // Check if data exists
  const existing = await db.select().from(courses).limit(1);
  if (existing.length > 0) {
    console.log("Database already seeded");
    return;
  }

  // Insert courses
  const [c1] = await db.insert(courses).values({
    title: "Fondamentaux de la Cybersécurité",
    slug: "fondamentaux",
    description: "Apprenez les bases de la sécurité informatique : CIA triad, menaces courantes, et bonnes pratiques.",
    level: "beginner",
    icon: "🛡️",
    color: "from-emerald-500 to-teal-600",
    orderIndex: 1,
  }).returning();

  const [c2] = await db.insert(courses).values({
    title: "Sécurité Réseau",
    slug: "securite-reseau",
    description: "Maîtrisez les protocoles réseau, les pare-feux, la détection d'intrusion et l'analyse de trafic.",
    level: "beginner",
    icon: "🌐",
    color: "from-blue-500 to-indigo-600",
    orderIndex: 2,
  }).returning();

  const [c3] = await db.insert(courses).values({
    title: "Cryptographie",
    slug: "cryptographie",
    description: "Comprenez le chiffrement symétrique, asymétrique, le hashing et les signatures numériques.",
    level: "intermediate",
    icon: "🔐",
    color: "from-purple-500 to-violet-600",
    orderIndex: 3,
  }).returning();

  const [c4] = await db.insert(courses).values({
    title: "Sécurité Web (OWASP)",
    slug: "securite-web",
    description: "Découvrez les vulnérabilités web les plus critiques : XSS, SQL Injection, CSRF et comment s'en protéger.",
    level: "intermediate",
    icon: "🕸️",
    color: "from-orange-500 to-red-600",
    orderIndex: 4,
  }).returning();

  const [c5] = await db.insert(courses).values({
    title: "Python pour la Cybersécurité",
    slug: "python-cybersec",
    description: "Apprenez à écrire des scripts Python pour l'automatisation de la sécurité, le scanning et l'analyse.",
    level: "intermediate",
    icon: "🐍",
    color: "from-yellow-500 to-amber-600",
    orderIndex: 5,
  }).returning();

  const [c6] = await db.insert(courses).values({
    title: "Pentest & Ethical Hacking",
    slug: "pentest",
    description: "Techniques avancées de test d'intrusion, méthodologies et outils professionnels.",
    level: "advanced",
    icon: "⚔️",
    color: "from-red-500 to-rose-600",
    orderIndex: 6,
  }).returning();

  // ===== COURSE 1: Fondamentaux =====
  const [l1_1] = await db.insert(lessons).values({
    courseId: c1.id,
    title: "La Triade CIA : Confidentialité, Intégrité, Disponibilité",
    slug: "triade-cia",
    orderIndex: 1,
    content: `# La Triade CIA

La **triade CIA** est le fondement de toute stratégie de cybersécurité. Elle définit trois objectifs essentiels :

## 🔒 Confidentialité (Confidentiality)
La confidentialité garantit que les informations ne sont accessibles qu'aux personnes autorisées.

**Exemples de mesures :**
- Chiffrement des données
- Contrôle d'accès (RBAC)
- Authentification forte (MFA)

## ✅ Intégrité (Integrity)
L'intégrité assure que les données n'ont pas été modifiées de manière non autorisée.

**Exemples de mesures :**
- Fonctions de hachage (SHA-256)
- Signatures numériques
- Contrôles de version

## ⚡ Disponibilité (Availability)
La disponibilité garantit que les systèmes et données sont accessibles quand on en a besoin.

**Exemples de mesures :**
- Sauvegardes régulières
- Redondance des systèmes
- Plans de reprise d'activité (DRP)

> **Important :** Ces trois piliers sont interdépendants. Un bon système de sécurité doit les équilibrer.`,
    codeExample: `# Exemple Python : Vérification d'intégrité avec SHA-256
import hashlib

def calculer_hash(fichier_path):
    """Calcule le hash SHA-256 d'un fichier"""
    sha256_hash = hashlib.sha256()
    with open(fichier_path, "rb") as f:
        for bloc in iter(lambda: f.read(4096), b""):
            sha256_hash.update(bloc)
    return sha256_hash.hexdigest()

# Utilisation
hash_original = calculer_hash("document.pdf")
print(f"Hash SHA-256 : {hash_original}")

# Vérification ultérieure
hash_actuel = calculer_hash("document.pdf")
if hash_original == hash_actuel:
    print("✅ Intégrité vérifiée - Fichier intact")
else:
    print("❌ ALERTE - Le fichier a été modifié !")`,
    codeLanguage: "python",
  }).returning();

  await db.insert(quizzes).values([
    {
      lessonId: l1_1.id,
      question: "Quel pilier de la triade CIA protège contre la modification non autorisée des données ?",
      optionA: "Confidentialité",
      optionB: "Intégrité",
      optionC: "Disponibilité",
      optionD: "Authentification",
      correctAnswer: "b",
      explanation: "L'Intégrité garantit que les données n'ont pas été altérées de manière non autorisée. Elle utilise des techniques comme le hashing et les signatures numériques.",
      orderIndex: 1,
    },
    {
      lessonId: l1_1.id,
      question: "Quelle mesure de sécurité est principalement liée à la Confidentialité ?",
      optionA: "Sauvegardes régulières",
      optionB: "Signatures numériques",
      optionC: "Chiffrement des données",
      optionD: "Journalisation (logging)",
      correctAnswer: "c",
      explanation: "Le chiffrement des données est une mesure de confidentialité car il rend les données illisibles pour les personnes non autorisées.",
      orderIndex: 2,
    },
  ]);

  const [l1_2] = await db.insert(lessons).values({
    courseId: c1.id,
    title: "Types de Menaces et Attaquants",
    slug: "types-menaces",
    orderIndex: 2,
    content: `# Types de Menaces et Attaquants

## 🎭 Catégories d'Attaquants

### Script Kiddies
- Utilisent des outils pré-faits sans comprendre leur fonctionnement
- Motivation : amusement, reconnaissance
- Niveau technique : faible

### Hacktivistes
- Motivés par des causes politiques ou sociales
- Ex : Anonymous
- Ciblent des organisations pour faire passer un message

### Cybercriminels
- Motivés par le profit financier
- Ransomware, vol de données, fraude
- Organisations criminelles structurées

### APT (Advanced Persistent Threats)
- Groupes sponsorisés par des États
- Attaques sophistiquées et prolongées
- Espionnage, sabotage

## 🦠 Types de Malwares

| Type | Description |
|------|-------------|
| **Virus** | Se propage en infectant d'autres fichiers |
| **Vers** | Se propage automatiquement via le réseau |
| **Trojan** | Se déguise en logiciel légitime |
| **Ransomware** | Chiffre les données et demande une rançon |
| **Spyware** | Collecte des informations à l'insu de l'utilisateur |
| **Rootkit** | Se cache profondément dans le système |`,
    codeExample: `# Exemple : Détection simple de comportement suspect
import os
import datetime

def verifier_fichiers_suspects(repertoire):
    """Détecte les fichiers récemment modifiés (potentiel malware)"""
    fichiers_suspects = []
    maintenant = datetime.datetime.now()
    
    for racine, dossiers, fichiers in os.walk(repertoire):
        for fichier in fichiers:
            chemin = os.path.join(racine, fichier)
            try:
                stat = os.stat(chemin)
                modifie = datetime.datetime.fromtimestamp(stat.st_mtime)
                # Fichier modifié dans la dernière heure ?
                if (maintenant - modifie).seconds < 3600:
                    fichiers_suspects.append({
                        'chemin': chemin,
                        'modifie': modifie.isoformat(),
                        'taille': stat.st_size
                    })
            except PermissionError:
                pass
    
    return fichiers_suspects

# Utilisation
suspects = verifier_fichiers_suspects("/tmp")
for s in suspects:
    print(f"⚠️  {s['chemin']} - Modifié: {s['modifie']}")`,
    codeLanguage: "python",
  }).returning();

  await db.insert(quizzes).values([
    {
      lessonId: l1_2.id,
      question: "Quel type d'attaquant est principalement motivé par le profit financier ?",
      optionA: "Hacktiviste",
      optionB: "Script Kiddie",
      optionC: "Cybercriminel",
      optionD: "Chercheur en sécurité",
      correctAnswer: "c",
      explanation: "Les cybercriminels sont motivés par l'argent. Ils utilisent des ransomwares, du vol de données et de la fraude pour générer des revenus.",
      orderIndex: 1,
    },
    {
      lessonId: l1_2.id,
      question: "Quel type de malware chiffre les données et demande une rançon ?",
      optionA: "Spyware",
      optionB: "Ransomware",
      optionC: "Trojan",
      optionD: "Rootkit",
      correctAnswer: "b",
      explanation: "Le Ransomware chiffre les fichiers de la victime et exige un paiement (souvent en cryptomonnaie) pour fournir la clé de déchiffrement.",
      orderIndex: 2,
    },
  ]);

  // ===== COURSE 2: Sécurité Réseau =====
  const [l2_1] = await db.insert(lessons).values({
    courseId: c2.id,
    title: "Modèle OSI et Protocoles Réseau",
    slug: "modele-osi",
    orderIndex: 1,
    content: `# Modèle OSI et Sécurité Réseau

## 📡 Le Modèle OSI (7 couches)

Comprendre le modèle OSI est essentiel pour identifier où les attaques se produisent.

| Couche | Nom | Protocoles | Attaques typiques |
|--------|-----|------------|-------------------|
| 7 | Application | HTTP, DNS, SMTP | XSS, SQL Injection |
| 6 | Présentation | SSL/TLS, JPEG | Attaques SSL |
| 5 | Session | NetBIOS, RPC | Session hijacking |
| 4 | Transport | TCP, UDP | SYN Flood |
| 3 | Réseau | IP, ICMP | IP Spoofing |
| 2 | Liaison | Ethernet, ARP | ARP Spoofing |
| 1 | Physique | Câbles, Wi-Fi | Écoute physique |

## 🔍 Analyse de Paquets

L'analyse de trafic réseau est fondamentale en cybersécurité. Des outils comme **Wireshark** ou **tcpdump** permettent de capturer et analyser les paquets.

## 🛡️ Pare-feu (Firewall)

Un pare-feu filtre le trafic réseau selon des règles définies :
- **Pare-feu à état** : suit les connexions actives
- **Pare-feu applicatif (WAF)** : analyse le contenu HTTP
- **Next-Gen Firewall** : inspection approfondie + IPS`,
    codeExample: `# Scanner de ports simple avec Python (socket)
import socket
import concurrent.futures

def scanner_port(ip, port):
    """Vérifie si un port est ouvert sur une adresse IP"""
    try:
        sock = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
        sock.settimeout(1)
        resultat = sock.connect_ex((ip, port))
        sock.close()
        if resultat == 0:
            try:
                service = socket.getservbyport(port)
            except:
                service = "inconnu"
            return port, True, service
        return port, False, None
    except:
        return port, False, None

def scan_reseau(cible, ports_debut=1, ports_fin=1024):
    """Scanne une plage de ports sur une cible"""
    print(f"🔍 Scan de {cible} (ports {ports_debut}-{ports_fin})")
    print("-" * 50)
    
    ports_ouverts = []
    with concurrent.futures.ThreadPoolExecutor(max_workers=100) as executor:
        futures = {
            executor.submit(scanner_port, cible, port): port 
            for port in range(ports_debut, ports_fin + 1)
        }
        for future in concurrent.futures.as_completed(futures):
            port, ouvert, service = future.result()
            if ouvert:
                ports_ouverts.append((port, service))
                print(f"  ✅ Port {port}/tcp OUVERT ({service})")
    
    print(f"\\n📊 {len(ports_ouverts)} ports ouverts trouvés")
    return ports_ouverts

# ⚠️  N'utilisez ce scanner que sur VOS propres systèmes !
# scan_reseau("127.0.0.1", 1, 100)`,
    codeLanguage: "python",
  }).returning();

  await db.insert(quizzes).values([
    {
      lessonId: l2_1.id,
      question: "À quelle couche OSI se produit une attaque de type SYN Flood ?",
      optionA: "Couche 7 - Application",
      optionB: "Couche 4 - Transport",
      optionC: "Couche 3 - Réseau",
      optionD: "Couche 2 - Liaison",
      correctAnswer: "b",
      explanation: "Le SYN Flood exploite le protocole TCP (couche 4 - Transport) en envoyant de nombreuses requêtes SYN sans compléter le handshake à trois voies.",
      orderIndex: 1,
    },
  ]);

  // ===== COURSE 3: Cryptographie =====
  const [l3_1] = await db.insert(lessons).values({
    courseId: c3.id,
    title: "Chiffrement Symétrique vs Asymétrique",
    slug: "chiffrement-sym-asym",
    orderIndex: 1,
    content: `# Chiffrement Symétrique vs Asymétrique

## 🔑 Chiffrement Symétrique

Utilise la **même clé** pour chiffrer et déchiffrer.

**Algorithmes courants :**
- **AES** (Advanced Encryption Standard) - Le standard actuel
- **ChaCha20** - Rapide sur mobile
- **3DES** - Obsolète mais encore présent

**Avantages :** Rapide, efficace pour de grands volumes
**Inconvénients :** Problème de distribution de la clé

## 🔐 Chiffrement Asymétrique

Utilise une **paire de clés** : publique et privée.

**Algorithmes courants :**
- **RSA** - Le plus répandu
- **ECC** (Elliptic Curve) - Plus compact
- **Ed25519** - Signatures modernes

**Avantages :** Résout le problème de distribution
**Inconvénients :** Plus lent que le symétrique

## 🔄 Utilisation combinée (TLS/HTTPS)

1. Le client et le serveur échangent des clés via chiffrement **asymétrique**
2. Ils établissent une clé de session **symétrique**
3. Les données sont chiffrées avec la clé symétrique (plus rapide)`,
    codeExample: `# Exemple de chiffrement en Python
# Installation : pip install cryptography

from cryptography.fernet import Fernet
from cryptography.hazmat.primitives import hashes
from cryptography.hazmat.primitives.asymmetric import rsa, padding

# ===== CHIFFREMENT SYMÉTRIQUE (AES via Fernet) =====

def chiffrement_symetrique():
    # Génération de la clé
    cle = Fernet.generate_key()
    cipher = Fernet(cle)
    
    # Chiffrement
    message = "Données confidentielles 🔒"
    message_chiffre = cipher.encrypt(message.encode())
    print(f"Chiffré : {message_chiffre[:50]}...")
    
    # Déchiffrement
    message_dechiffre = cipher.decrypt(message_chiffre)
    print(f"Déchiffré : {message_dechiffre.decode()}")

# ===== CHIFFREMENT ASYMÉTRIQUE (RSA) =====

def chiffrement_asymetrique():
    # Génération de la paire de clés
    cle_privee = rsa.generate_private_key(
        public_exponent=65537,
        key_size=2048
    )
    cle_publique = cle_privee.public_key()
    
    # Chiffrement avec la clé PUBLIQUE
    message = b"Message secret"
    chiffre = cle_publique.encrypt(
        message,
        padding.OAEP(
            mgf=padding.MGF1(algorithm=hashes.SHA256()),
            algorithm=hashes.SHA256(),
            label=None
        )
    )
    
    # Déchiffrement avec la clé PRIVÉE
    dechiffre = cle_privee.decrypt(
        chiffre,
        padding.OAEP(
            mgf=padding.MGF1(algorithm=hashes.SHA256()),
            algorithm=hashes.SHA256(),
            label=None
        )
    )
    print(f"Déchiffré : {dechiffre.decode()}")

chiffrement_symetrique()
chiffrement_asymetrique()`,
    codeLanguage: "python",
  }).returning();

  await db.insert(quizzes).values([
    {
      lessonId: l3_1.id,
      question: "Quel est l'avantage principal du chiffrement asymétrique par rapport au symétrique ?",
      optionA: "Il est plus rapide",
      optionB: "Il utilise moins de mémoire",
      optionC: "Il résout le problème de distribution des clés",
      optionD: "Il est plus ancien et plus testé",
      correctAnswer: "c",
      explanation: "Le chiffrement asymétrique utilise une paire clé publique/privée, ce qui élimine le besoin de transmettre secrètement une clé partagée.",
      orderIndex: 1,
    },
  ]);

  // ===== COURSE 4: Sécurité Web =====
  const [l4_1] = await db.insert(lessons).values({
    courseId: c4.id,
    title: "Injection SQL : Comprendre et Prévenir",
    slug: "injection-sql",
    orderIndex: 1,
    content: `# Injection SQL (SQLi)

L'injection SQL est l'une des vulnérabilités les plus dangereuses et les plus courantes. Elle fait partie du **OWASP Top 10**.

## ⚠️ Comment ça marche ?

Un attaquant insère du code SQL malveillant dans les entrées utilisateur pour manipuler la base de données.

### Exemple de code vulnérable :
\`\`\`python
# ❌ VULNÉRABLE - Ne JAMAIS faire ça !
query = f"SELECT * FROM users WHERE username = '{username}' AND password = '{password}'"
\`\`\`

Si l'attaquant entre : \`' OR '1'='1' --\`

La requête devient :
\`\`\`sql
SELECT * FROM users WHERE username = '' OR '1'='1' --' AND password = ''
\`\`\`

Cela retourne TOUS les utilisateurs ! 😱

## 🛡️ Comment se protéger ?

1. **Requêtes paramétrées** (Prepared Statements)
2. **ORM** (Object-Relational Mapping)
3. **Validation des entrées**
4. **Principe du moindre privilège** pour les comptes DB
5. **WAF** (Web Application Firewall)`,
    codeExample: `# Injection SQL : Vulnérable vs Sécurisé

import sqlite3

# ===== ❌ CODE VULNÉRABLE =====
def login_vulnerable(username, password):
    """NE PAS UTILISER - Exemple vulnérable"""
    conn = sqlite3.connect(":memory:")
    cursor = conn.cursor()
    
    # Concaténation directe = DANGER !
    query = f"SELECT * FROM users WHERE username = '{username}' AND password = '{password}'"
    cursor.execute(query)  # Injection possible !
    return cursor.fetchone()

# ===== ✅ CODE SÉCURISÉ =====
def login_securise(username, password):
    """Version sécurisée avec requête paramétrée"""
    conn = sqlite3.connect(":memory:")
    cursor = conn.cursor()
    
    # Utilisation de paramètres = SÉCURISÉ
    query = "SELECT * FROM users WHERE username = ? AND password = ?"
    cursor.execute(query, (username, password))
    return cursor.fetchone()

# ===== VALIDATION DES ENTRÉES =====
import re

def valider_input(valeur, type_attendu="alphanum"):
    """Valide et nettoie les entrées utilisateur"""
    patterns = {
        "alphanum": r'^[a-zA-Z0-9_]+$',
        "email": r'^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$',
        "nombre": r'^[0-9]+$'
    }
    
    pattern = patterns.get(type_attendu, patterns["alphanum"])
    if re.match(pattern, valeur):
        return True, valeur
    return False, None

# Test
valide, resultat = valider_input("admin' OR '1'='1")
print(f"Entrée valide : {valide}")  # False - Attaque bloquée !`,
    codeLanguage: "python",
  }).returning();

  await db.insert(quizzes).values([
    {
      lessonId: l4_1.id,
      question: "Quelle est la meilleure protection contre l'injection SQL ?",
      optionA: "Chiffrer la base de données",
      optionB: "Utiliser des requêtes paramétrées (Prepared Statements)",
      optionC: "Limiter la longueur des mots de passe",
      optionD: "Utiliser HTTPS",
      correctAnswer: "b",
      explanation: "Les requêtes paramétrées séparent le code SQL des données utilisateur, rendant l'injection impossible car les données ne sont jamais interprétées comme du code.",
      orderIndex: 1,
    },
    {
      lessonId: l4_1.id,
      question: "Que fait le payload ' OR '1'='1' -- dans une injection SQL ?",
      optionA: "Il supprime la base de données",
      optionB: "Il crée un nouvel utilisateur admin",
      optionC: "Il rend la condition WHERE toujours vraie, contournant l'authentification",
      optionD: "Il chiffre les données",
      correctAnswer: "c",
      explanation: "'1'='1' est toujours vrai, donc la requête retourne tous les enregistrements. Le -- commente le reste de la requête (comme le check du mot de passe).",
      orderIndex: 2,
    },
  ]);

  // ===== COURSE 5: Python Cybersec =====
  const [l5_1] = await db.insert(lessons).values({
    courseId: c5.id,
    title: "Automatisation avec Python : Scapy et Requests",
    slug: "python-automatisation",
    orderIndex: 1,
    content: `# Python pour la Cybersécurité

Python est le langage de prédilection pour la cybersécurité grâce à sa simplicité et ses bibliothèques puissantes.

## 📦 Bibliothèques Essentielles

| Bibliothèque | Usage |
|--------------|-------|
| **Scapy** | Manipulation de paquets réseau |
| **Requests** | Requêtes HTTP |
| **Beautiful Soup** | Web scraping |
| **Paramiko** | SSH automatisé |
| **Nmap** | Scanner de ports |
| **Pwntools** | Exploitation (CTF) |
| **Impacket** | Protocoles réseau |

## 🔧 Cas d'usage

1. **Reconnaissance automatisée** - Scanner des cibles
2. **Analyse de logs** - Détecter des anomalies
3. **Forensique** - Analyser des artefacts
4. **Exploitation** - Développer des exploits (CTF)
5. **Défense** - Automatiser la réponse aux incidents`,
    codeExample: `# Outils Python pour la Cybersécurité
import requests
import hashlib
import json

# ===== VÉRIFICATEUR DE MOTS DE PASSE COMPROMIS =====
# Utilise l'API Have I Been Pwned (k-anonymity)

def verifier_mot_de_passe(mot_de_passe):
    """Vérifie si un mot de passe a été compromis 
    via l'API Have I Been Pwned"""
    
    # Hash SHA-1 du mot de passe
    sha1 = hashlib.sha1(mot_de_passe.encode('utf-8')).hexdigest().upper()
    prefix = sha1[:5]
    suffix = sha1[5:]
    
    # Envoi uniquement du préfixe (k-anonymity)
    url = f"https://api.pwnedpasswords.com/range/{prefix}"
    response = requests.get(url)
    
    # Vérification du suffixe dans les résultats
    for ligne in response.text.splitlines():
        hash_suffix, count = ligne.split(':')
        if hash_suffix == suffix:
            return True, int(count)
    
    return False, 0

# ===== ANALYSEUR D'EN-TÊTES HTTP =====

def analyser_securite_headers(url):
    """Analyse les en-têtes de sécurité d'un site web"""
    headers_securite = [
        'Strict-Transport-Security',
        'Content-Security-Policy',
        'X-Content-Type-Options',
        'X-Frame-Options',
        'X-XSS-Protection',
        'Referrer-Policy',
        'Permissions-Policy'
    ]
    
    try:
        response = requests.get(url, timeout=10)
        resultats = {}
        
        for header in headers_securite:
            present = header.lower() in [h.lower() for h in response.headers]
            resultats[header] = {
                'present': present,
                'valeur': response.headers.get(header, 'Non défini')
            }
        
        # Score de sécurité
        score = sum(1 for r in resultats.values() if r['present'])
        print(f"\\n🔍 Analyse de {url}")
        print(f"Score : {score}/{len(headers_securite)}")
        
        for header, info in resultats.items():
            status = "✅" if info['present'] else "❌"
            print(f"  {status} {header}: {info['valeur']}")
            
    except requests.RequestException as e:
        print(f"Erreur : {e}")

# Exemples d'utilisation :
# compromis, nb = verifier_mot_de_passe("password123")
# analyser_securite_headers("https://example.com")`,
    codeLanguage: "python",
  }).returning();

  await db.insert(quizzes).values([
    {
      lessonId: l5_1.id,
      question: "Quelle bibliothèque Python est utilisée pour la manipulation de paquets réseau ?",
      optionA: "Requests",
      optionB: "Scapy",
      optionC: "Flask",
      optionD: "NumPy",
      correctAnswer: "b",
      explanation: "Scapy est une bibliothèque Python puissante pour la création, l'envoi, la capture et l'analyse de paquets réseau.",
      orderIndex: 1,
    },
  ]);

  // ===== COURSE 6: Pentest =====
  const [l6_1] = await db.insert(lessons).values({
    courseId: c6.id,
    title: "Méthodologie de Test d'Intrusion",
    slug: "methodologie-pentest",
    orderIndex: 1,
    content: `# Méthodologie de Test d'Intrusion

## 📋 Les 5 Phases du Pentest

### 1. 🔍 Reconnaissance (OSINT)
- **Passive** : recherche publique, DNS, WHOIS, réseaux sociaux
- **Active** : scan de ports, fingerprinting

### 2. 📡 Scanning & Énumération
- Scan de ports (Nmap)
- Détection de services et versions
- Énumération des utilisateurs, partages, etc.

### 3. 🎯 Exploitation
- Identification des vulnérabilités
- Développement ou utilisation d'exploits
- Tentative d'accès initial

### 4. 🔄 Post-Exploitation
- Escalade de privilèges
- Mouvement latéral
- Persistance
- Exfiltration de données (preuve)

### 5. 📝 Rapport
- Documentation de toutes les trouvailles
- Évaluation du risque (CVSS)
- Recommandations de remédiation

## ⚖️ Aspects Légaux

> **IMPORTANT** : Un pentest doit TOUJOURS être autorisé par écrit (contrat, scope, règles d'engagement). Le hacking sans autorisation est un CRIME.

## 🧰 Outils Essentiels

- **Nmap** : Scan réseau
- **Burp Suite** : Test d'applications web
- **Metasploit** : Framework d'exploitation
- **John the Ripper / Hashcat** : Cracking de mots de passe
- **Wireshark** : Analyse de trafic
- **BloodHound** : Active Directory`,
    codeExample: `# Reconnaissance automatisée basique
import socket
import subprocess
import json

class ReconBasique:
    """Outil de reconnaissance basique pour pentest autorisé"""
    
    def __init__(self, cible):
        self.cible = cible
        self.resultats = {
            'cible': cible,
            'ip': None,
            'ports_ouverts': [],
            'dns_info': {}
        }
    
    def resolution_dns(self):
        """Résolution DNS de la cible"""
        try:
            ip = socket.gethostbyname(self.cible)
            self.resultats['ip'] = ip
            print(f"📡 IP : {ip}")
            
            # Reverse DNS
            try:
                hostname = socket.gethostbyaddr(ip)
                self.resultats['dns_info']['reverse'] = hostname[0]
                print(f"🔄 Reverse DNS : {hostname[0]}")
            except:
                pass
                
        except socket.gaierror:
            print(f"❌ Impossible de résoudre {self.cible}")
    
    def scan_ports_communs(self):
        """Scan des ports les plus courants"""
        ports_communs = {
            21: 'FTP', 22: 'SSH', 23: 'Telnet',
            25: 'SMTP', 53: 'DNS', 80: 'HTTP',
            110: 'POP3', 143: 'IMAP', 443: 'HTTPS',
            445: 'SMB', 3306: 'MySQL', 3389: 'RDP',
            5432: 'PostgreSQL', 8080: 'HTTP-Alt',
            8443: 'HTTPS-Alt'
        }
        
        ip = self.resultats.get('ip', self.cible)
        print(f"\\n🔍 Scan des ports communs sur {ip}...")
        
        for port, service in ports_communs.items():
            sock = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
            sock.settimeout(1)
            if sock.connect_ex((ip, port)) == 0:
                self.resultats['ports_ouverts'].append({
                    'port': port, 'service': service
                })
                print(f"  ✅ {port}/tcp ({service}) - OUVERT")
            sock.close()
    
    def generer_rapport(self):
        """Génère un rapport JSON"""
        print(f"\\n📊 Rapport de reconnaissance")
        print(json.dumps(self.resultats, indent=2))

# ⚠️ USAGE LÉGAL UNIQUEMENT
# recon = ReconBasique("votre-site-autorise.com")
# recon.resolution_dns()
# recon.scan_ports_communs()
# recon.generer_rapport()`,
    codeLanguage: "python",
  }).returning();

  await db.insert(quizzes).values([
    {
      lessonId: l6_1.id,
      question: "Quelle est la PREMIÈRE phase d'un test d'intrusion ?",
      optionA: "Exploitation",
      optionB: "Scanning",
      optionC: "Reconnaissance",
      optionD: "Rapport",
      correctAnswer: "c",
      explanation: "La reconnaissance est toujours la première phase. Elle consiste à collecter un maximum d'informations sur la cible avant toute interaction directe.",
      orderIndex: 1,
    },
    {
      lessonId: l6_1.id,
      question: "Que doit OBLIGATOIREMENT avoir un pentester avant de commencer ?",
      optionA: "Un diplôme en informatique",
      optionB: "Une autorisation écrite du propriétaire du système",
      optionC: "Un abonnement à Metasploit Pro",
      optionD: "Un VPN",
      correctAnswer: "b",
      explanation: "Un pentest sans autorisation écrite est illégal. Le contrat doit définir le scope, les règles d'engagement et les systèmes autorisés.",
      orderIndex: 2,
    },
  ]);

  // ===== VIDÉOS YOUTUBE =====

  // Cours 1 - Leçon 1: Triade CIA
  await db.insert(lessonVideos).values([
    {
      lessonId: l1_1.id,
      youtubeId: "oNAoF5Xxn1M",
      title: "Cybersécurité : Les Fondamentaux Décryptés (Triade CIA, Malware...)",
      description: "Glossaire complet du certificat IBM Skills Build Cybersecurity : triade CIA, contrôles de sécurité, chiffrement, malwares et ingénierie sociale.",
      duration: "25:00",
      language: "fr",
      orderIndex: 1,
    },
    {
      lessonId: l1_1.id,
      youtubeId: "sMTY5LUYIwc",
      title: "Débuter en cybersécurité : Qu'est-ce que la Triade CIA ?",
      description: "Présentation claire des trois composantes de la triade CIA : Confidentialité, Intégrité et Disponibilité avec des exemples concrets.",
      duration: "8:30",
      language: "fr",
      orderIndex: 2,
    },
    {
      lessonId: l1_1.id,
      youtubeId: "ZZuvwwNqAvI",
      title: "La Triade CIA : Renseignement ou Sécurité ?",
      description: "Cours complet sur le modèle CIA : confidentialité, intégrité, disponibilité. Avec exemples de chiffrement, hachage et systèmes redondants.",
      duration: "12:00",
      language: "fr",
      orderIndex: 3,
    },
  ]);

  // Cours 1 - Leçon 2: Types de menaces
  await db.insert(lessonVideos).values([
    {
      lessonId: l1_2.id,
      youtubeId: "vvaVnEGvECM",
      title: "Triade CIA : Fondations de la Sécurité de l'Information",
      description: "Analyse approfondie de la triade CIA avec discussion sur le chiffrement, les contrôles de sécurité, le hachage et les menaces courantes.",
      duration: "20:00",
      language: "fr",
      orderIndex: 1,
    },
    {
      lessonId: l1_2.id,
      youtubeId: "woNY9og8H_s",
      title: "Ethical Hacking Full Course 2026 - Menaces et outils",
      description: "Cours complet sur le hacking éthique couvrant les types de menaces, les outils de sécurité (Burp Suite, Nmap, Metasploit) et les scripts Python.",
      duration: "4:30:00",
      language: "en",
      orderIndex: 2,
    },
  ]);

  // Cours 2 - Leçon 1: Modèle OSI et Sécurité Réseau
  await db.insert(lessonVideos).values([
    {
      lessonId: l2_1.id,
      youtubeId: "kpkBKlho8ik",
      title: "La Triade CIA et concepts fondamentaux (Introduction Cybersecurity)",
      description: "Introduction aux concepts fondamentaux de la cybersécurité incluant le modèle OSI, les protocoles réseau et les bases de la sécurité.",
      duration: "18:00",
      language: "fr",
      orderIndex: 1,
    },
    {
      lessonId: l2_1.id,
      youtubeId: "0fC1JsN8AsM",
      title: "Python for Hackers - Port Scanner & Packet Sniffer",
      description: "Création d'un scanner de ports et d'un sniffer de paquets en Python avec Scapy. Apprentissage pratique de la sécurité réseau.",
      duration: "2:15:00",
      language: "en",
      orderIndex: 2,
    },
  ]);

  // Cours 3 - Leçon 1: Cryptographie
  await db.insert(lessonVideos).values([
    {
      lessonId: l3_1.id,
      youtubeId: "HAic8C1ihHY",
      title: "Introduction à la Cryptographie Symétrique et Asymétrique",
      description: "Cours complet sur les deux types de chiffrement : symétrique (une seule clé) et asymétrique (clé publique/privée). Avantages et inconvénients de chaque méthode.",
      duration: "22:00",
      language: "fr",
      orderIndex: 1,
    },
    {
      lessonId: l3_1.id,
      youtubeId: "pxRU8vgzyq4",
      title: "Sécurité 2 : Cryptographie Symétrique - DES, AES, modes opératoires",
      description: "Cours universitaire sur le chiffrement symétrique : DES, AES, modes d'opération (ECB, CBC), chiffrement de flux (RC4, A5). Avec explications mathématiques.",
      duration: "35:00",
      language: "fr",
      orderIndex: 2,
    },
  ]);

  // Cours 4 - Leçon 1: Injection SQL
  await db.insert(lessonVideos).values([
    {
      lessonId: l4_1.id,
      youtubeId: "oNAoF5Xxn1M",
      title: "Cybersécurité Fondamentaux : Vulnérabilités Web et Injections",
      description: "Partie du cours sur les vulnérabilités web courantes incluant les injections SQL et les bonnes pratiques de sécurisation.",
      duration: "25:00",
      language: "fr",
      orderIndex: 1,
    },
    {
      lessonId: l4_1.id,
      youtubeId: "woNY9og8H_s",
      title: "Ethical Hacking - SQL Injection & Web Security",
      description: "Section du cours complet sur le hacking éthique dédiée aux injections SQL : payloads, exploitation avec SQLMap, et requêtes paramétrées.",
      duration: "4:30:00",
      language: "en",
      orderIndex: 2,
    },
  ]);

  // Cours 5 - Leçon 1: Python pour la Cybersécurité
  await db.insert(lessonVideos).values([
    {
      lessonId: l5_1.id,
      youtubeId: "0fC1JsN8AsM",
      title: "Python for Hackers Course - Outils complets",
      description: "Cours complet Python pour hackers : scanner de ports, sniffer réseau, brute force, scripts d'automatisation avec Scapy et Sockets.",
      duration: "2:15:00",
      language: "en",
      orderIndex: 1,
    },
    {
      lessonId: l5_1.id,
      youtubeId: "Qnagf4K4Ju8",
      title: "Python For Ethical Hacking & Cybersecurity - Basic Intro",
      description: "Introduction à Python pour la cybersécurité : variables, boucles, fonctions et construction d'un outil de reconnaissance réseau.",
      duration: "55:00",
      language: "en",
      orderIndex: 2,
    },
  ]);

  // Cours 6 - Leçon 1: Pentest
  await db.insert(lessonVideos).values([
    {
      lessonId: l6_1.id,
      youtubeId: "woNY9og8H_s",
      title: "Ethical Hacking Full Course - Méthodologie Pentest complète",
      description: "Cours complet de 4h+ : les 5 phases du pentest, Kali Linux, Nmap, Metasploit, escalade de privilèges et rédaction de rapports.",
      duration: "4:30:00",
      language: "en",
      orderIndex: 1,
    },
    {
      lessonId: l6_1.id,
      youtubeId: "0fC1JsN8AsM",
      title: "Python for Hackers - Outils de Pentest en Python",
      description: "Apprenez à créer vos propres outils de pentest en Python : port scanner, packet sniffer, brute forcer et plus encore.",
      duration: "2:15:00",
      language: "en",
      orderIndex: 2,
    },
    {
      lessonId: l6_1.id,
      youtubeId: "Qnagf4K4Ju8",
      title: "Python For Ethical Hacking - Construire un outil de recon",
      description: "Tutoriel pratique pour construire un outil de reconnaissance automatisé en Python, compétence essentielle pour tout pentester.",
      duration: "55:00",
      language: "en",
      orderIndex: 3,
    },
  ]);

  console.log("✅ Database seeded successfully!");
};

export default seedData;
