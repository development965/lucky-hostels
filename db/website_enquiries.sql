-- Leads from the website's enquiry and visit forms. Written by src/lib/services/leads.ts.
-- Run once on the hostel-management database. Times are stored in UTC.
CREATE TABLE IF NOT EXISTS website_enquiries (
  id          BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  kind        VARCHAR(16)  NOT NULL COMMENT 'enquiry or visit',
  status      VARCHAR(32)  NOT NULL DEFAULT 'New' COMMENT 'for staff follow-up',
  name        VARCHAR(191) NOT NULL,
  phone       VARCHAR(20)  NOT NULL COMMENT '10-digit Indian mobile',
  branch_id   VARCHAR(16)  DEFAULT NULL COMMENT 'branches.id',
  hostel      VARCHAR(191) NOT NULL COMMENT 'hostel page on the website',
  gender      VARCHAR(16)  DEFAULT NULL COMMENT 'enquiry: men or women',
  sharing     VARCHAR(16)  DEFAULT NULL COMMENT 'enquiry: beds per room, or any',
  food        VARCHAR(16)  DEFAULT NULL COMMENT 'enquiry: with, without or any',
  visit_date  DATE         DEFAULT NULL COMMENT 'visit only',
  visit_time  VARCHAR(64)  DEFAULT NULL COMMENT 'visit only',
  message     TEXT         DEFAULT NULL,
  created_at  TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_created (created_at),
  KEY idx_branch (branch_id),
  KEY idx_phone (phone)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
