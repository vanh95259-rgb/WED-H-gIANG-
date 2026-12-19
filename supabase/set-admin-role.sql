do $$
declare
  admin_user_id uuid;
begin
  select id into admin_user_id
  from auth.users
  where lower(email) = lower('vanh95259@gmail.com')
    and email_confirmed_at is not null;

  if admin_user_id is null then
    raise exception 'Create and confirm the Supabase Auth user vanh95259@gmail.com before running this script';
  end if;

  update auth.users
  set raw_app_meta_data = coalesce(raw_app_meta_data, '{}'::jsonb) || '{"role":"admin"}'::jsonb
  where id = admin_user_id;
end;
$$;
