// Client-side SQL execution engine using sql.js (SQLite compiled to WebAssembly)
export type QueryResult = {
  columns: string[]
  values: (string | number | null)[][]
  rowCount: number
  message?: string
  error?: string
  executionTime?: number
}

export type TableInfo = {
  name: string
  columns: { name: string; type: string; notnull: number; pk: number }[]
  rowCount: number
}

// Sample data for initialization
export const sampleSchemas = {
  ecommerce: `
-- Création de la table clients
CREATE TABLE IF NOT EXISTS clients (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  nom VARCHAR(100) NOT NULL,
  email VARCHAR(150) UNIQUE,
  ville VARCHAR(100),
  date_inscription DATE
);

-- Création de la table produits
CREATE TABLE IF NOT EXISTS produits (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  nom VARCHAR(200) NOT NULL,
  categorie VARCHAR(100),
  prix DECIMAL(10,2) NOT NULL,
  stock INTEGER DEFAULT 0
);

-- Création de la table commandes
CREATE TABLE IF NOT EXISTS commandes (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  client_id INTEGER NOT NULL,
  date_commande DATE NOT NULL,
  montant_total DECIMAL(10,2),
  statut VARCHAR(50) DEFAULT 'en_attente',
  FOREIGN KEY (client_id) REFERENCES clients(id)
);

-- Création de la table lignes_commande
CREATE TABLE IF NOT EXISTS lignes_commande (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  commande_id INTEGER NOT NULL,
  produit_id INTEGER NOT NULL,
  quantite INTEGER NOT NULL,
  prix_unitaire DECIMAL(10,2) NOT NULL,
  FOREIGN KEY (commande_id) REFERENCES commandes(id),
  FOREIGN KEY (produit_id) REFERENCES produits(id)
);

-- Insertion des données clients
INSERT INTO clients (nom, email, ville, date_inscription) VALUES
('Marie Dupont', 'marie.dupont@email.fr', 'Paris', '2024-01-15'),
('Jean Martin', 'jean.martin@email.fr', 'Lyon', '2024-02-20'),
('Sophie Bernard', 'sophie.b@email.fr', 'Marseille', '2024-03-10'),
('Pierre Durand', 'p.durand@email.fr', 'Paris', '2024-01-25'),
('Claire Petit', 'claire.petit@email.fr', 'Bordeaux', '2024-04-05');

-- Insertion des données produits
INSERT INTO produits (nom, categorie, prix, stock) VALUES
('Laptop Pro 15', 'Informatique', 1299.99, 25),
('Smartphone X12', 'Mobile', 899.00, 50),
('Écouteurs Sans Fil', 'Audio', 149.99, 100),
('Tablette 10 pouces', 'Informatique', 499.00, 30),
('Montre Connectée', 'Accessoires', 249.99, 45);

-- Insertion des commandes
INSERT INTO commandes (client_id, date_commande, montant_total, statut) VALUES
(1, '2024-06-01', 1449.98, 'livree'),
(2, '2024-06-05', 899.00, 'livree'),
(1, '2024-06-10', 249.99, 'en_cours'),
(3, '2024-06-12', 648.99, 'livree'),
(4, '2024-06-15', 1799.98, 'en_attente');

-- Insertion des lignes de commande
INSERT INTO lignes_commande (commande_id, produit_id, quantite, prix_unitaire) VALUES
(1, 1, 1, 1299.99),
(1, 3, 1, 149.99),
(2, 2, 1, 899.00),
(3, 5, 1, 249.99),
(4, 4, 1, 499.00),
(4, 3, 1, 149.99),
(5, 1, 1, 1299.99),
(5, 4, 1, 499.99);
`,
  hospital: `
-- Création de la table patients
CREATE TABLE IF NOT EXISTS patients (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  nom VARCHAR(100) NOT NULL,
  prenom VARCHAR(100) NOT NULL,
  date_naissance DATE,
  numero_secu VARCHAR(15) UNIQUE,
  ville VARCHAR(100)
);

-- Création de la table medecins
CREATE TABLE IF NOT EXISTS medecins (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  nom VARCHAR(100) NOT NULL,
  prenom VARCHAR(100) NOT NULL,
  specialite VARCHAR(100),
  service VARCHAR(100)
);

-- Création de la table consultations
CREATE TABLE IF NOT EXISTS consultations (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  patient_id INTEGER NOT NULL,
  medecin_id INTEGER NOT NULL,
  date_consultation DATE NOT NULL,
  diagnostic TEXT,
  cout DECIMAL(10,2),
  FOREIGN KEY (patient_id) REFERENCES patients(id),
  FOREIGN KEY (medecin_id) REFERENCES medecins(id)
);

-- Insertion des patients
INSERT INTO patients (nom, prenom, date_naissance, numero_secu, ville) VALUES
('Dupont', 'Marie', '1985-03-15', '185031234567890', 'Paris'),
('Martin', 'Jean', '1972-08-22', '172081234567891', 'Lyon'),
('Bernard', 'Sophie', '1990-12-01', '290121234567892', 'Marseille'),
('Petit', 'Pierre', '1968-05-30', '168051234567893', 'Paris');

-- Insertion des médecins
INSERT INTO medecins (nom, prenom, specialite, service) VALUES
('Moreau', 'Anne', 'Cardiologie', 'Urgences'),
('Robert', 'Paul', 'Médecine Générale', 'Consultations'),
('Durand', 'Claire', 'Pédiatrie', 'Pédiatrie');

-- Insertion des consultations
INSERT INTO consultations (patient_id, medecin_id, date_consultation, diagnostic, cout) VALUES
(1, 1, '2024-06-01', 'Contrôle cardiaque routine', 85.00),
(2, 2, '2024-06-03', 'Grippe saisonnière', 25.00),
(1, 2, '2024-06-10', 'Suivi traitement', 25.00),
(3, 3, '2024-06-12', 'Vaccination', 35.00),
(4, 1, '2024-06-15', 'Hypertension', 85.00);
`,
}

// Exercise definitions
export interface SQLExercise {
  id: string
  title: string
  description: string
  context: string
  objective: string
  hint?: string
  initialQuery?: string
  expectedQuery?: string
  validationFn?: (result: QueryResult) => boolean
  difficulty: "easy" | "medium" | "hard"
  category: string
  schema: "ecommerce" | "hospital"
}

export const exercises: SQLExercise[] = [
  // SELECT basics
  {
    id: "select-all",
    title: "Sélectionner toutes les colonnes",
    description: "Affichez tous les clients de la base de données.",
    context: "E-commerce",
    objective: "Utilisez SELECT * pour afficher toutes les données de la table clients.",
    hint: "La syntaxe de base est : SELECT * FROM nom_table;",
    initialQuery: "-- Affichez tous les clients\nSELECT ",
    expectedQuery: "SELECT * FROM clients;",
    difficulty: "easy",
    category: "SELECT",
    schema: "ecommerce",
    validationFn: (result) => result.columns.length >= 4 && result.rowCount >= 5,
  },
  {
    id: "select-columns",
    title: "Sélectionner des colonnes spécifiques",
    description: "Affichez uniquement le nom et l'email des clients.",
    context: "E-commerce",
    objective: "Sélectionnez seulement les colonnes nom et email de la table clients.",
    hint: "Listez les colonnes séparées par des virgules : SELECT col1, col2 FROM table;",
    initialQuery: "-- Sélectionnez nom et email\nSELECT ",
    difficulty: "easy",
    category: "SELECT",
    schema: "ecommerce",
    validationFn: (result) => result.columns.length === 2 && result.columns.includes("nom"),
  },
  // WHERE clause
  {
    id: "where-basic",
    title: "Filtrer avec WHERE",
    description: "Trouvez tous les clients de Paris.",
    context: "E-commerce",
    objective: "Utilisez la clause WHERE pour filtrer les clients habitant à Paris.",
    hint: "Ajoutez WHERE colonne = 'valeur' après FROM",
    initialQuery: "-- Clients de Paris\nSELECT * FROM clients\nWHERE ",
    difficulty: "easy",
    category: "WHERE",
    schema: "ecommerce",
    validationFn: (result) => result.rowCount >= 1 && result.values.every((row) => row.some((v) => v === "Paris")),
  },
  {
    id: "where-comparison",
    title: "Filtrer avec comparaison",
    description: "Trouvez les produits dont le prix est supérieur à 500€.",
    context: "E-commerce",
    objective: "Utilisez l'opérateur > pour filtrer les produits chers.",
    hint: "Les opérateurs disponibles sont : =, !=, <, >, <=, >=",
    initialQuery: "-- Produits > 500€\nSELECT * FROM produits\nWHERE ",
    difficulty: "easy",
    category: "WHERE",
    schema: "ecommerce",
    validationFn: (result) => result.rowCount >= 1 && result.columns.includes("prix"),
  },
  // ORDER BY
  {
    id: "orderby-asc",
    title: "Trier les résultats",
    description: "Affichez les produits triés par prix croissant.",
    context: "E-commerce",
    objective: "Utilisez ORDER BY pour trier les résultats.",
    hint: "ORDER BY colonne ASC (ou DESC pour décroissant)",
    initialQuery: "-- Produits triés par prix\nSELECT * FROM produits\n",
    difficulty: "easy",
    category: "ORDER BY",
    schema: "ecommerce",
  },
  // JOIN
  {
    id: "join-basic",
    title: "Jointure simple",
    description: "Affichez les commandes avec le nom du client.",
    context: "E-commerce",
    objective: "Utilisez JOIN pour relier les tables commandes et clients.",
    hint: "JOIN table2 ON table1.clé = table2.clé",
    initialQuery:
      "-- Commandes avec nom client\nSELECT commandes.id, clients.nom, commandes.montant_total\nFROM commandes\n",
    difficulty: "medium",
    category: "JOIN",
    schema: "ecommerce",
    validationFn: (result) => result.columns.includes("nom") && result.rowCount >= 1,
  },
  {
    id: "join-multiple",
    title: "Jointure multiple",
    description: "Affichez les détails complets des commandes avec produits.",
    context: "E-commerce",
    objective: "Joignez les tables commandes, lignes_commande et produits.",
    hint: "Vous pouvez enchaîner plusieurs JOIN",
    initialQuery:
      "-- Détails commandes avec produits\nSELECT c.id AS commande, p.nom AS produit, lc.quantite\nFROM commandes c\n",
    difficulty: "hard",
    category: "JOIN",
    schema: "ecommerce",
  },
  // GROUP BY
  {
    id: "groupby-count",
    title: "Compter avec GROUP BY",
    description: "Comptez le nombre de clients par ville.",
    context: "E-commerce",
    objective: "Utilisez GROUP BY et COUNT() pour regrouper les données.",
    hint: "SELECT colonne, COUNT(*) FROM table GROUP BY colonne",
    initialQuery: "-- Clients par ville\nSELECT ville, COUNT(*) AS nb_clients\nFROM clients\n",
    difficulty: "medium",
    category: "GROUP BY",
    schema: "ecommerce",
  },
  {
    id: "groupby-sum",
    title: "Somme par groupe",
    description: "Calculez le chiffre d'affaires par client.",
    context: "E-commerce",
    objective: "Utilisez SUM() avec GROUP BY pour agréger les montants.",
    initialQuery:
      "-- CA par client\nSELECT clients.nom, SUM(commandes.montant_total) AS total\nFROM commandes\nJOIN clients ON commandes.client_id = clients.id\n",
    difficulty: "medium",
    category: "GROUP BY",
    schema: "ecommerce",
  },
  // Hospital context
  {
    id: "hospital-select",
    title: "Patients d'une ville",
    description: "Trouvez tous les patients de Paris.",
    context: "Hôpital",
    objective: "Filtrez les patients par ville.",
    initialQuery: "-- Patients de Paris\nSELECT * FROM patients\n",
    difficulty: "easy",
    category: "SELECT",
    schema: "hospital",
  },
  {
    id: "hospital-join",
    title: "Consultations par médecin",
    description: "Affichez les consultations avec le nom du médecin.",
    context: "Hôpital",
    objective: "Joignez les tables consultations et medecins.",
    initialQuery:
      "-- Consultations avec médecin\nSELECT c.date_consultation, m.nom, m.specialite, c.diagnostic\nFROM consultations c\n",
    difficulty: "medium",
    category: "JOIN",
    schema: "hospital",
  },
]
