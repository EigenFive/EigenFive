-- V2__cities_and_checklists.sql

CREATE TABLE cities (
    id VARCHAR(64) PRIMARY KEY, -- e.g., 'darmstadt'
    name VARCHAR(120) NOT NULL,
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE checklists (
    id SERIAL PRIMARY KEY,
    city_id VARCHAR(64) NOT NULL REFERENCES cities(id) ON DELETE CASCADE,
    process_type VARCHAR(64) NOT NULL, -- matches ProcessType enum
    deadline_hint TEXT,
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,
    UNIQUE (city_id, process_type)
);

CREATE TABLE checklist_items (
    id VARCHAR(100) NOT NULL,
    checklist_id INT NOT NULL REFERENCES checklists(id) ON DELETE CASCADE,
    label VARCHAR(255) NOT NULL,
    is_required BOOLEAN NOT NULL DEFAULT TRUE,
    hint TEXT,
    sort_order INT NOT NULL DEFAULT 0,
    PRIMARY KEY (checklist_id, id)
);

-- Tied to Flask session user_id -> users.id
-- Tied to Flask session user_id -> users.id (UUID)
CREATE TABLE user_checklist_states (
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    checklist_id INT NOT NULL REFERENCES checklists(id) ON DELETE CASCADE,
    checked_item_ids JSONB NOT NULL DEFAULT '[]'::jsonb,
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (user_id, checklist_id)
);

-- Seed Data (Darmstadt)
INSERT INTO cities (id, name)
VALUES
    ('darmstadt', 'Darmstadt'),
    ('dieburg', 'Dieburg')
ON CONFLICT (id) DO NOTHING;

INSERT INTO checklists (city_id, process_type, deadline_hint)
VALUES 
(
    'darmstadt',
    'residence_permit',
    'Apply 6 to 8 weeks before your current visa or residence permit expires'
),
(
    'dieburg',
    'residence_permit',
    'Apply 6 to 8 weeks before your current visa or residence permit expires'
)
ON CONFLICT (city_id, process_type) DO NOTHING;

INSERT INTO checklist_items (id, checklist_id, label, is_required, hint, sort_order)
SELECT v.id, c.id, v.label, v.is_required, v.hint, v.sort_order
FROM checklists c
CROSS JOIN (VALUES
    ('application_form', 'Completed application form', TRUE, 'Antrag auf Erteilung/Verlängerung eines Aufenthaltstitels', 1),
    ('passport', 'Valid passport', TRUE, 'Original plus copy of the photo page and current visa/permit', 2),
    ('biometric_photo', 'Biometric passport photo', TRUE, 'Recent photo (not older than 6 months, 35x45 mm)', 3),
    ('anmeldung', 'Registration certificate (Meldebescheinigung)', TRUE, 'Proof of your current registered address', 4),
    ('health_insurance', 'Proof of health insurance', TRUE, 'Membership certificate (Versicherungsbescheinigung), not just the card', 5),
    ('proof_of_income', 'Proof of financial means', TRUE, 'Payslips (last 3 months), employment contract, or blocked account (Sperrkonto)', 6),
    ('rental_contract', 'Rental contract & current rent proof', TRUE, 'Mietvertrag and recent bank transfer or landlord confirmation', 7),
    ('purpose_proof', 'Proof of purpose of stay', TRUE, 'e.g., enrollment certificate (Immatrikulationsbescheinigung) or job contract', 8),
    ('previous_permit', 'Previous residence permit / eAT', FALSE, 'Required only for renewals or changes', 9),
    ('fee', 'Processing fee', TRUE, 'Usually around €93–€110 depending on permit type (EC card or cash)', 10)
) AS v(id, label, is_required, hint, sort_order)
WHERE c.city_id = 'darmstadt' AND c.process_type = 'residence_permit'
ON CONFLICT (checklist_id, id) DO NOTHING;