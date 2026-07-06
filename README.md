# Solace Sandbox — no database, spin up in 2 minutes

A tiny NestJS API (in-memory mock data, **no Postgres/TypeORM setup**) + a React
app using React Query, React Hook Form, and Zod. Made for *playing* — spin it up
and add functionality.

## Run it

**Terminal 1 — API:**
```bash
cd api
npm install
npm run start:dev      # http://localhost:3001/api
```

**Terminal 2 — Web:**
```bash
cd web
npm install
npm run dev            # http://localhost:5173
```

Open http://localhost:5173. You'll see 3 seeded users. Create one, delete one —
the list updates with no manual refresh (that's `invalidateQueries`). Open the
browser Network tab and watch: a POST, then an automatic GET right after. That
POST-then-GET *is* React Query's invalidate-and-refetch, made visible.

> Data lives in memory in `api/src/users/users.service.ts` and resets on restart.

## Where things are
```
api/src/
  main.ts                     # bootstrap, /api prefix, ValidationPipe, CORS
  app.module.ts
  users/
    users.service.ts          # in-memory data + logic  ← edit data here
    users.controller.ts       # REST endpoints
    users.module.ts
    create-user.dto.ts        # request validation

web/src/
  api/users.ts                # React Query hooks  ← the stuff to master
  api/types.ts
  pages/UsersPage.tsx         # list + delete
  components/CreateUserForm.tsx  # RHF + Zod form
  main.tsx                    # QueryClientProvider
```

## Things to build (pick a few — these mirror likely live prompts)

**Warm-ups**
- Add a `PATCH /users/:id` endpoint + service method, and an "edit" flow on the
  frontend with a `useUpdateUser` mutation that invalidates `['users']`.
- Show a count of users by role at the top of the list.

**The archetypal task: add a field end-to-end**
1. Add `phone: string` to the `User` interface + seed data in `users.service.ts`.
2. Add `phone` to `CreateUserDto` with a validator.
3. Add `phone` to the Zod schema + a form input in `CreateUserForm.tsx`.
4. Render `phone` in `UsersPage.tsx`.

**A detail page (React Query with a dynamic key)**
- `GET /users/:id` already exists. Add a `useUser(id)` hook:
  ```ts
  export function useUser(id: string) {
    return useQuery({ queryKey: userKeys.detail(id), queryFn: () => fetchUser(id) });
  }
  ```
  Build a detail view that uses it. Note the per-id cache key.

**A filter**
- Add a role dropdown that filters the list. Try it two ways: client-side
  (filter `users` in the component) vs. server-side (`GET /users?role=patient`,
  and put `role` in the query key so each filter caches separately:
  `['users', { role }]`).

**Practice the React Query story out loud** while you build: "I mutate, the
server updates, onSuccess invalidates the key, the query refetches from the
server, the UI updates — I never manually refresh."
