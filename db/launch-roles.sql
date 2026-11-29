-- Run once as the migration owner AFTER schema migration, on the intended branch.
-- Set login passwords in the provider console or psql's interactive password prompt.
BEGIN;
CREATE ROLE wagewise_web LOGIN NOSUPERUSER NOCREATEDB NOCREATEROLE NOREPLICATION NOBYPASSRLS;
CREATE ROLE wagewise_refresh LOGIN NOSUPERUSER NOCREATEDB NOCREATEROLE NOREPLICATION NOBYPASSRLS;
GRANT USAGE ON SCHEMA public TO wagewise_web, wagewise_refresh;
GRANT SELECT ON public.retrievable_chunks, public.chunk_embeddings TO wagewise_web;
GRANT SELECT, INSERT, UPDATE (micro_usd) ON public.model_spend TO wagewise_web;
GRANT SELECT ON public.retrievable_chunks TO wagewise_refresh;
GRANT SELECT, INSERT, UPDATE ON public.source_documents, public.document_versions,
  public.ingestion_runs, public.embedding_runs, public.chunk_embeddings TO wagewise_refresh;
GRANT SELECT, INSERT ON public.document_sections, public.document_chunks,
  public.ingestion_run_items, public.embedding_models TO wagewise_refresh;
-- Abort instead of inheriting broader rights from an existing PUBLIC grant.
DO $$
BEGIN
  IF has_schema_privilege('wagewise_web', 'public', 'CREATE')
     OR EXISTS (SELECT 1 FROM pg_class c JOIN pg_namespace n ON c.relnamespace = n.oid
       WHERE n.nspname = 'public' AND c.relkind IN ('r', 'v') AND c.relname <> 'model_spend'
         AND (has_any_column_privilege('wagewise_web', c.oid, 'INSERT, UPDATE')
           OR has_table_privilege('wagewise_web', c.oid, 'DELETE, TRUNCATE, TRIGGER'))) THEN
    RAISE EXCEPTION 'Review inherited PUBLIC privileges before granting application access';
  END IF;
END $$;
COMMIT;
