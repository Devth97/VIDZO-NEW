-- Ad studio: template ad renders ride the same quote -> job -> attempt -> credit ledger as every other job.
-- 'ad' quotes and jobs render brand-filled motion templates in the media worker; outputs are 'ad' assets.
alter table public.quotes drop constraint if exists quotes_scope_check;
alter table public.quotes add constraint quotes_scope_check
  check (scope in ('frame', 'characters', 'character', 'video', 'scene', 'export', 'analysis', 'ad'));

alter table public.jobs drop constraint if exists jobs_kind_check;
alter table public.jobs add constraint jobs_kind_check
  check (kind in ('analysis', 'frame', 'characters', 'character', 'video', 'scene', 'export', 'ad'));

alter table public.assets drop constraint if exists assets_kind_check;
alter table public.assets add constraint assets_kind_check
  check (kind in ('reference', 'product', 'logo', 'frame', 'character', 'clip', 'export', 'ad'));
