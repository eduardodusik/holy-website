begin;

create extension if not exists pgtap with schema extensions;
select plan(11);

select ok((select relrowsecurity from pg_class where oid = 'public.waitlist'::regclass),
          'the waitlist uses row level security');

select ok(not has_any_column_privilege('anon', 'public.waitlist', 'SELECT, INSERT, UPDATE'),
          'anonymous clients have no access to email addresses');
select ok(not has_any_column_privilege('authenticated', 'public.waitlist', 'SELECT, INSERT, UPDATE'),
          'signed-in users have no access to email addresses');
select ok(not has_function_privilege('anon', 'public.join_waitlist(text)', 'EXECUTE'),
          'anonymous clients cannot bypass the web endpoint');
select ok(not has_function_privilege('authenticated', 'public.join_waitlist(text)', 'EXECUTE'),
          'signed-in users cannot bypass the web endpoint');
select ok(not has_any_column_privilege('service_role', 'public.waitlist', 'SELECT, UPDATE'),
          'the API role cannot list or edit signups');
select ok(not has_table_privilege('service_role', 'public.waitlist', 'DELETE'),
          'the API role cannot remove signups');

set local role service_role;
select lives_ok($$select public.join_waitlist('test+holy@example.com')$$,
                'the server can add an address');
select lives_ok($$select public.join_waitlist('test+holy@example.com')$$,
                'a retry has the same outcome');
select throws_ok($$select public.join_waitlist('TEST+HOLY@example.com')$$, '23514', null,
                 'the database rejects addresses that have not been normalized');
reset role;

select is((select count(*) from public.waitlist where email = 'test+holy@example.com'),
          1::bigint, 'a retry does not duplicate the row');

select * from finish();
rollback;
