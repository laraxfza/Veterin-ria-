
// URL do projeto Supabase
const SUPABASE_URL = "COLE_AQUI_SUA_PROJECT_URL";

// Chave pública do projeto
const SUPABASE_KEY = "sb_publishable_QNomuW7kTecf7NUJ-OKkhA_jG78aEfx";

// Criando a conexão com o Supabase
const supabase = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);
