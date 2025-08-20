-- Script de inicialização do banco de dados GoodWe

-- Criar extensões necessárias
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Criar schema para organização
CREATE SCHEMA IF NOT EXISTS goodwe;

-- Tabela para armazenar dados de potência vegetal
CREATE TABLE IF NOT EXISTS goodwe.potencia_vegetal (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    horario TIMESTAMP WITH TIME ZONE NOT NULL,
    fv_watts DECIMAL(10,2) DEFAULT 0,
    soc_percent DECIMAL(5,2) DEFAULT 0,
    bateria_watts DECIMAL(10,2) DEFAULT 0,
    rede_watts DECIMAL(10,2) DEFAULT 0,
    carga_watts DECIMAL(10,2) DEFAULT 0,
    planta VARCHAR(100),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Índices para otimização
CREATE INDEX IF NOT EXISTS idx_potencia_vegetal_horario ON goodwe.potencia_vegetal(horario);
CREATE INDEX IF NOT EXISTS idx_potencia_vegetal_planta ON goodwe.potencia_vegetal(planta);
CREATE INDEX IF NOT EXISTS idx_potencia_vegetal_created_at ON goodwe.potencia_vegetal(created_at);

-- Tabela para logs de uploads
CREATE TABLE IF NOT EXISTS goodwe.upload_logs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    filename VARCHAR(255) NOT NULL,
    original_name VARCHAR(255) NOT NULL,
    file_size BIGINT,
    mime_type VARCHAR(100),
    status VARCHAR(50) DEFAULT 'processing',
    error_message TEXT,
    records_processed INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    completed_at TIMESTAMP WITH TIME ZONE
);

-- Índices para logs
CREATE INDEX IF NOT EXISTS idx_upload_logs_status ON goodwe.upload_logs(status);
CREATE INDEX IF NOT EXISTS idx_upload_logs_created_at ON goodwe.upload_logs(created_at);

-- Função para atualizar updated_at automaticamente
CREATE OR REPLACE FUNCTION goodwe.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Trigger para atualizar updated_at na tabela potencia_vegetal
CREATE TRIGGER update_potencia_vegetal_updated_at 
    BEFORE UPDATE ON goodwe.potencia_vegetal 
    FOR EACH ROW EXECUTE FUNCTION goodwe.update_updated_at_column();

-- Inserir dados de exemplo (opcional)
INSERT INTO goodwe.potencia_vegetal (horario, fv_watts, soc_percent, bateria_watts, rede_watts, carga_watts, planta) 
VALUES 
    (NOW() - INTERVAL '1 hour', 0, 79, 447.75, 4, 443.75, 'Bauer'),
    (NOW() - INTERVAL '55 minutes', 0, 79, 358.32, -6, 364.32, 'Bauer'),
    (NOW() - INTERVAL '50 minutes', 0, 79, 358.32, 0, 358.32, 'Bauer')
ON CONFLICT DO NOTHING;

-- Comentários nas tabelas
COMMENT ON TABLE goodwe.potencia_vegetal IS 'Tabela para armazenar dados de potência de sistemas fotovoltaicos';
COMMENT ON TABLE goodwe.upload_logs IS 'Tabela para registrar uploads de arquivos Excel';

COMMENT ON COLUMN goodwe.potencia_vegetal.horario IS 'Data e hora da medição';
COMMENT ON COLUMN goodwe.potencia_vegetal.fv_watts IS 'Potência fotovoltaica em watts';
COMMENT ON COLUMN goodwe.potencia_vegetal.soc_percent IS 'Estado de carga da bateria em percentual';
COMMENT ON COLUMN goodwe.potencia_vegetal.bateria_watts IS 'Potência da bateria em watts';
COMMENT ON COLUMN goodwe.potencia_vegetal.rede_watts IS 'Potência da rede elétrica em watts';
COMMENT ON COLUMN goodwe.potencia_vegetal.carga_watts IS 'Potência da carga em watts';
