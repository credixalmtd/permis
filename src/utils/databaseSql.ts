import { PermitApplication, User, PermitType, Payment, DigitalPermit } from '../types';

export const DATABASE_SCHEMA_SQL = `-- =============================================================================
-- PERMIS DIGITAL — Base de Données MySQL 8.0+ / MariaDB
-- Plateforme numérique de demande et de gestion des permis en ligne
-- Fichier d'initialisation et de structure de base de données relationnelle
-- =============================================================================

SET FOREIGN_KEY_CHECKS = 0;
SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";

-- -----------------------------------------------------------------------------
-- 1. Table : users (Citoyens et Administrateurs)
-- -----------------------------------------------------------------------------
DROP TABLE IF EXISTS \`users\`;
CREATE TABLE \`users\` (
  \`id\` VARCHAR(50) NOT NULL,
  \`firstname\` VARCHAR(100) NOT NULL,
  \`lastname\` VARCHAR(100) NOT NULL,
  \`email\` VARCHAR(191) NOT NULL UNIQUE,
  \`phone\` VARCHAR(30) NULL,
  \`birth_date\` DATE NULL,
  \`gender\` ENUM('M', 'F') DEFAULT 'M',
  \`address\` TEXT NULL,
  \`city\` VARCHAR(100) NULL,
  \`country\` VARCHAR(100) DEFAULT 'Côte d\\'Ivoire',
  \`national_id\` VARCHAR(50) NULL UNIQUE,
  \`password_hash\` VARCHAR(255) NOT NULL DEFAULT '$2y$10$e8w3Xj7B9Wf8eL8Fv3w3v.2K8t9G5p6Q4e3W2Y1U0z9X8w7v6u5t4',
  \`role\` ENUM('citizen', 'admin') DEFAULT 'citizen',
  \`status\` ENUM('active', 'blocked', 'pending') DEFAULT 'active',
  \`avatar_url\` VARCHAR(255) NULL,
  \`created_at\` DATETIME DEFAULT CURRENT_TIMESTAMP,
  \`updated_at\` DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (\`id\`),
  INDEX \`idx_users_role\` (\`role\`),
  INDEX \`idx_users_status\` (\`status\`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------------------------------
-- 2. Table : permit_types (Catalogue des types et catégories de permis)
-- -----------------------------------------------------------------------------
DROP TABLE IF EXISTS \`permit_types\`;
CREATE TABLE \`permit_types\` (
  \`id\` VARCHAR(50) NOT NULL,
  \`code\` VARCHAR(50) NOT NULL UNIQUE,
  \`name\` VARCHAR(150) NOT NULL,
  \`category\` VARCHAR(20) NOT NULL,
  \`description\` TEXT NULL,
  \`conditions_json\` JSON NULL,
  \`required_documents_json\` JSON NULL,
  \`price\` DECIMAL(10,2) NOT NULL DEFAULT 0.00,
  \`currency\` VARCHAR(10) DEFAULT 'FCFA',
  \`validity_years\` INT NOT NULL DEFAULT 10,
  \`estimated_days\` INT NOT NULL DEFAULT 5,
  \`is_active\` TINYINT(1) DEFAULT 1,
  \`icon_name\` VARCHAR(50) DEFAULT 'Car',
  \`created_at\` DATETIME DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (\`id\`),
  INDEX \`idx_permit_code\` (\`code\`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------------------------------
-- 3. Table : applications (Demandes de permis formulées par les usagers)
-- -----------------------------------------------------------------------------
DROP TABLE IF EXISTS \`applications\`;
CREATE TABLE \`applications\` (
  \`id\` VARCHAR(50) NOT NULL,
  \`application_number\` VARCHAR(50) NOT NULL UNIQUE,
  \`user_id\` VARCHAR(50) NOT NULL,
  \`permit_type_id\` VARCHAR(50) NOT NULL,
  \`application_type\` ENUM('first_time', 'renewal', 'temporary', 'professional', 'conversion') DEFAULT 'first_time',
  \`category\` VARCHAR(20) NOT NULL,
  \`processing_center\` VARCHAR(150) NOT NULL,
  \`requested_date\` DATE NULL,
  \`reason\` TEXT NULL,
  \`applicant_firstname\` VARCHAR(100) NOT NULL,
  \`applicant_lastname\` VARCHAR(100) NOT NULL,
  \`applicant_birth_date\` DATE NOT NULL,
  \`applicant_gender\` ENUM('M', 'F') DEFAULT 'M',
  \`applicant_phone\` VARCHAR(30) NOT NULL,
  \`applicant_email\` VARCHAR(191) NOT NULL,
  \`applicant_address\` TEXT NOT NULL,
  \`applicant_city\` VARCHAR(100) NOT NULL,
  \`applicant_country\` VARCHAR(100) DEFAULT 'Côte d\\'Ivoire',
  \`applicant_national_id\` VARCHAR(50) NULL,
  \`applicant_blood_group\` VARCHAR(10) NULL,
  \`applicant_emergency_contact\` VARCHAR(150) NULL,
  \`status\` ENUM('draft', 'submitted', 'payment_pending', 'paid', 'in_review', 'changes_requested', 'approved', 'permit_generated', 'rejected') DEFAULT 'draft',
  \`admin_notes\` TEXT NULL,
  \`rejection_reason\` TEXT NULL,
  \`changes_requested_comment\` TEXT NULL,
  \`submitted_at\` DATETIME NULL,
  \`reviewed_at\` DATETIME NULL,
  \`reviewed_by_admin_id\` VARCHAR(50) NULL,
  \`approved_at\` DATETIME NULL,
  \`permit_id\` VARCHAR(50) NULL,
  \`created_at\` DATETIME DEFAULT CURRENT_TIMESTAMP,
  \`updated_at\` DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (\`id\`),
  INDEX \`idx_app_user\` (\`user_id\`),
  INDEX \`idx_app_status\` (\`status\`),
  INDEX \`idx_app_number\` (\`application_number\`),
  CONSTRAINT \`fk_app_user\` FOREIGN KEY (\`user_id\`) REFERENCES \`users\` (\`id\`) ON DELETE CASCADE,
  CONSTRAINT \`fk_app_permit_type\` FOREIGN KEY (\`permit_type_id\`) REFERENCES \`permit_types\` (\`id\`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------------------------------
-- 4. Table : documents (Pièces justificatives versées au dossier)
-- -----------------------------------------------------------------------------
DROP TABLE IF EXISTS \`documents\`;
CREATE TABLE \`documents\` (
  \`id\` VARCHAR(50) NOT NULL,
  \`application_id\` VARCHAR(50) NOT NULL,
  \`type\` VARCHAR(50) NOT NULL,
  \`title\` VARCHAR(150) NOT NULL,
  \`file_name\` VARCHAR(255) NOT NULL,
  \`file_size\` VARCHAR(50) NULL,
  \`file_path\` VARCHAR(255) NOT NULL,
  \`status\` ENUM('pending', 'verified', 'rejected', 'missing') DEFAULT 'pending',
  \`comment\` TEXT NULL,
  \`uploaded_at\` DATETIME DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (\`id\`),
  INDEX \`idx_doc_application\` (\`application_id\`),
  CONSTRAINT \`fk_doc_application\` FOREIGN KEY (\`application_id\`) REFERENCES \`applications\` (\`id\`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------------------------------
-- 5. Table : payments (Transactions et règlements de frais de dossier)
-- -----------------------------------------------------------------------------
DROP TABLE IF EXISTS \`payments\`;
CREATE TABLE \`payments\` (
  \`id\` VARCHAR(50) NOT NULL,
  \`application_id\` VARCHAR(50) NOT NULL,
  \`application_number\` VARCHAR(50) NOT NULL,
  \`user_id\` VARCHAR(50) NOT NULL,
  \`user_name\` VARCHAR(150) NOT NULL,
  \`transaction_number\` VARCHAR(50) NOT NULL UNIQUE,
  \`amount\` DECIMAL(10,2) NOT NULL,
  \`currency\` VARCHAR(10) DEFAULT 'FCFA',
  \`method\` ENUM('orange_money', 'mtn_momo', 'wave', 'moov', 'credit_card', 'bank_transfer') NOT NULL,
  \`method_label\` VARCHAR(100) NOT NULL,
  \`phone_number\` VARCHAR(30) NULL,
  \`card_last4\` VARCHAR(10) NULL,
  \`receipt_number\` VARCHAR(50) NOT NULL UNIQUE,
  \`status\` ENUM('pending', 'completed', 'failed', 'refunded') DEFAULT 'completed',
  \`paid_at\` DATETIME DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (\`id\`),
  INDEX \`idx_pay_application\` (\`application_id\`),
  INDEX \`idx_pay_trx\` (\`transaction_number\`),
  CONSTRAINT \`fk_pay_application\` FOREIGN KEY (\`application_id\`) REFERENCES \`applications\` (\`id\`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------------------------------
-- 6. Table : permits (Permis numériques officiels émis)
-- -----------------------------------------------------------------------------
DROP TABLE IF EXISTS \`permits\`;
CREATE TABLE \`permits\` (
  \`id\` VARCHAR(50) NOT NULL,
  \`application_id\` VARCHAR(50) NOT NULL UNIQUE,
  \`application_number\` VARCHAR(50) NOT NULL,
  \`user_id\` VARCHAR(50) NOT NULL,
  \`permit_number\` VARCHAR(50) NOT NULL UNIQUE,
  \`category\` VARCHAR(20) NOT NULL,
  \`permit_type_name\` VARCHAR(150) NOT NULL,
  \`holder_firstname\` VARCHAR(100) NOT NULL,
  \`holder_lastname\` VARCHAR(100) NOT NULL,
  \`holder_birth_date\` DATE NOT NULL,
  \`holder_address\` TEXT NOT NULL,
  \`holder_photo\` VARCHAR(255) NOT NULL,
  \`issue_date\` DATE NOT NULL,
  \`expiry_date\` DATE NOT NULL,
  \`issuing_authority\` VARCHAR(200) NOT NULL,
  \`status\` ENUM('valid', 'expired', 'suspended', 'revoked') DEFAULT 'valid',
  \`qr_code_url\` VARCHAR(255) NOT NULL,
  \`security_hash\` VARCHAR(255) NOT NULL,
  \`blood_group\` VARCHAR(10) NULL,
  \`restrictions_json\` JSON NULL,
  \`points\` INT DEFAULT 12,
  \`created_at\` DATETIME DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (\`id\`),
  INDEX \`idx_permit_number\` (\`permit_number\`),
  INDEX \`idx_permit_status\` (\`status\`),
  CONSTRAINT \`fk_perm_application\` FOREIGN KEY (\`application_id\`) REFERENCES \`applications\` (\`id\`) ON DELETE CASCADE,
  CONSTRAINT \`fk_perm_user\` FOREIGN KEY (\`user_id\`) REFERENCES \`users\` (\`id\`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------------------------------
-- 7. Table : notifications (Système d'alertes citoyen et administration)
-- -----------------------------------------------------------------------------
DROP TABLE IF EXISTS \`notifications\`;
CREATE TABLE \`notifications\` (
  \`id\` VARCHAR(50) NOT NULL,
  \`user_id\` VARCHAR(50) NOT NULL,
  \`title\` VARCHAR(150) NOT NULL,
  \`message\` TEXT NOT NULL,
  \`type\` ENUM('info', 'success', 'warning', 'error') DEFAULT 'info',
  \`link\` VARCHAR(100) NULL,
  \`is_read\` TINYINT(1) DEFAULT 0,
  \`created_at\` DATETIME DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (\`id\`),
  INDEX \`idx_notif_user\` (\`user_id\`),
  INDEX \`idx_notif_read\` (\`is_read\`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------------------------------
-- 8. Table : activity_logs (Journal d'audit et de traçabilité système)
-- -----------------------------------------------------------------------------
DROP TABLE IF EXISTS \`activity_logs\`;
CREATE TABLE \`activity_logs\` (
  \`id\` VARCHAR(50) NOT NULL,
  \`user_id\` VARCHAR(50) NOT NULL,
  \`user_name\` VARCHAR(150) NOT NULL,
  \`user_role\` ENUM('citizen', 'admin') DEFAULT 'citizen',
  \`action\` VARCHAR(100) NOT NULL,
  \`description\` TEXT NOT NULL,
  \`target_id\` VARCHAR(100) NULL,
  \`created_at\` DATETIME DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (\`id\`),
  INDEX \`idx_log_created\` (\`created_at\`),
  INDEX \`idx_log_user\` (\`user_id\`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

SET FOREIGN_KEY_CHECKS = 1;
COMMIT;
`;

export function generateFullExportSql(
  users: User[],
  permitTypes: PermitType[],
  applications: PermitApplication[],
  payments: Payment[],
  permits: DigitalPermit[]
): string {
  let sql = DATABASE_SCHEMA_SQL;
  sql += `\n-- =============================================================================\n`;
  sql += `-- DONNÉES DE DÉMONSTRATION INSÉRÉES AUTOMATIQUEMENT\n`;
  sql += `-- =============================================================================\n\n`;

  // Insert Users
  sql += `-- Insertion des Utilisateurs\n`;
  users.forEach(u => {
    sql += `INSERT INTO \`users\` (\`id\`, \`firstname\`, \`lastname\`, \`email\`, \`phone\`, \`birth_date\`, \`gender\`, \`address\`, \`city\`, \`country\`, \`national_id\`, \`role\`, \`status\`) VALUES ('${u.id}', '${escapeSql(u.firstname)}', '${escapeSql(u.lastname)}', '${escapeSql(u.email)}', '${escapeSql(u.phone)}', '${u.birthDate}', '${u.gender}', '${escapeSql(u.address)}', '${escapeSql(u.city)}', '${escapeSql(u.country)}', '${escapeSql(u.nationalId || '')}', '${u.role}', '${u.status}');\n`;
  });

  // Insert Permit Types
  sql += `\n-- Insertion des Types de Permis\n`;
  permitTypes.forEach(p => {
    const condJson = JSON.stringify(p.conditions).replace(/'/g, "\\'");
    const docJson = JSON.stringify(p.requiredDocuments).replace(/'/g, "\\'");
    sql += `INSERT INTO \`permit_types\` (\`id\`, \`code\`, \`name\`, \`category\`, \`description\`, \`conditions_json\`, \`required_documents_json\`, \`price\`, \`currency\`, \`validity_years\`, \`estimated_days\`, \`is_active\`) VALUES ('${p.id}', '${p.code}', '${escapeSql(p.name)}', '${p.category}', '${escapeSql(p.description)}', '${condJson}', '${docJson}', ${p.price}, '${p.currency}', ${p.validityYears}, ${p.estimatedDays}, ${p.isActive ? 1 : 0});\n`;
  });

  // Insert Applications
  sql += `\n-- Insertion des Demandes\n`;
  applications.forEach(a => {
    sql += `INSERT INTO \`applications\` (\`id\`, \`application_number\`, \`user_id\`, \`permit_type_id\`, \`application_type\`, \`category\`, \`processing_center\`, \`applicant_firstname\`, \`applicant_lastname\`, \`applicant_birth_date\`, \`applicant_gender\`, \`applicant_phone\`, \`applicant_email\`, \`applicant_address\`, \`applicant_city\`, \`applicant_country\`, \`applicant_national_id\`, \`status\`, \`created_at\`) VALUES ('${a.id}', '${a.applicationNumber}', '${a.userId}', '${a.permitTypeId}', '${a.applicationType}', '${a.category}', '${escapeSql(a.processingCenter)}', '${escapeSql(a.applicant.firstname)}', '${escapeSql(a.applicant.lastname)}', '${a.applicant.birthDate}', '${a.applicant.gender}', '${escapeSql(a.applicant.phone)}', '${escapeSql(a.applicant.email)}', '${escapeSql(a.applicant.address)}', '${escapeSql(a.applicant.city)}', '${escapeSql(a.applicant.country)}', '${escapeSql(a.applicant.nationalId || '')}', '${a.status}', '${a.createdAt}');\n`;
  });

  // Insert Payments
  sql += `\n-- Insertion des Paiements\n`;
  payments.forEach(p => {
    sql += `INSERT INTO \`payments\` (\`id\`, \`application_id\`, \`application_number\`, \`user_id\`, \`user_name\`, \`transaction_number\`, \`amount\`, \`currency\`, \`method\`, \`method_label\`, \`receipt_number\`, \`status\`, \`paid_at\`) VALUES ('${p.id}', '${p.applicationId}', '${p.applicationNumber}', '${p.userId}', '${escapeSql(p.userName)}', '${p.transactionNumber}', ${p.amount}, '${p.currency}', '${p.method}', '${escapeSql(p.methodLabel)}', '${p.receiptNumber}', '${p.status}', '${p.paidAt}');\n`;
  });

  // Insert Permits
  sql += `\n-- Insertion des Permis Délivrés\n`;
  permits.forEach(pm => {
    sql += `INSERT INTO \`permits\` (\`id\`, \`application_id\`, \`application_number\`, \`user_id\`, \`permit_number\`, \`category\`, \`permit_type_name\`, \`holder_firstname\`, \`holder_lastname\`, \`holder_birth_date\`, \`holder_address\`, \`holder_photo\`, \`issue_date\`, \`expiry_date\`, \`issuing_authority\`, \`status\`, \`qr_code_url\`, \`security_hash\`, \`blood_group\`, \`points\`) VALUES ('${pm.id}', '${pm.applicationId}', '${pm.applicationNumber}', '${pm.userId}', '${pm.permitNumber}', '${pm.category}', '${escapeSql(pm.permitTypeName)}', '${escapeSql(pm.holderFirstname)}', '${escapeSql(pm.holderLastname)}', '${pm.holderBirthDate}', '${escapeSql(pm.holderAddress)}', '${escapeSql(pm.holderPhoto)}', '${pm.issueDate}', '${pm.expiryDate}', '${escapeSql(pm.issuingAuthority)}', '${pm.status}', '${escapeSql(pm.qrCodeUrl)}', '${pm.securityHash}', '${pm.bloodGroup || 'O+'}', ${pm.points || 12});\n`;
  });

  return sql;
}

function escapeSql(str: string): string {
  if (!str) return '';
  return str.replace(/[\0\x08\x09\x1a\n\r"'\\\%]/g, function (char) {
    switch (char) {
      case "\0":
        return "\\0";
      case "\x08":
        return "\\b";
      case "\x09":
        return "\\t";
      case "\x1a":
        return "\\z";
      case "\n":
        return "\\n";
      case "\r":
        return "\\r";
      case "\"":
      case "'":
      case "\\":
      case "%":
        return "\\" + char;
      default:
        return char;
    }
  });
}
