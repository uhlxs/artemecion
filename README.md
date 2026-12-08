<br>
<p align="center">
<a href="https://github.com/alexisveryreal"><img width="125" src="https://static.wikia.nocookie.net/finalfantasy/images/f/fc/Ff9_artemicion.jpg/revision/latest?cb=20111201184121" alt="Artemicion"></a>
</p>

<br>

# Artemecion

[Artemecion](https://finalfantasy.fandom.com/wiki/Artemicion#Final_Fantasy_IX) is a bill/subscription project, meant to help you keep track of all your bills and when they need to be paid

# Stack

- [Next.js 16](https://nextjs.org/) (App Router, Turbopack)
- [better-auth](https://better-auth.com/) for authentication
- [Prisma 7](https://www.prisma.io/) + [Neon](https://neon.tech/home) Postgres
- [ui-sdk](https://ui-sdk.dev/) components with [shadcn/ui](https://ui.shadcn.com/) styling and Tailwind CSS 4
- [React Hook Form](https://react-hook-form.com/) + [next-safe-action](https://next-safe-action.dev/)

# Showcase

<img width="1050" alt="image" src="https://github.com/user-attachments/assets/1b301861-4f57-44b4-ac85-5782d60d83c2">

- Also Dark mode on all pages

<img width="1114" alt="image" src="https://github.com/user-attachments/assets/184c738f-4992-4bee-bdac-293c68f1015f">

- Email/password and social authentication with [better-auth](https://better-auth.com/)

<img width="1050" alt="image" src="https://github.com/user-attachments/assets/b2a6f570-1f59-4823-8f9a-7fdb1ef1e252">

- Dashboard to track your bills

<img width="1114" alt="image" src="https://github.com/user-attachments/assets/2301613b-03eb-4b01-9738-0dedf0224742">

- Form to create a new bill built with TailwindCSS, form validation powered by [react-hook-form](https://react-hook-form.com/) along with server actions

<img width="1114" alt="image" src="https://github.com/user-attachments/assets/baf2f09e-33a7-46e4-b17d-48d61a81246c">

<img width="1114" alt="image" src="https://github.com/user-attachments/assets/cf5ef4fb-07c0-4b02-9114-63e9638f9800">

## Running Locally

### Dependencies

```sh
bun install
```

### Environment Variables

```sh
cp .env.example .env
```

Set `DATABASE_URL` and `BETTER_AUTH_SECRET` (`openssl rand -base64 32`). GitHub
and Google sign-in show up once their client id and secret are set.

### Usage

```sh
bunx prisma db push
bun dev
```

## License

This application is licensed under the [Apache-2.0 license](https://github.com/alexisveryreal/artemecion/blob/main/LICENSE). If you're copying this website just let me know.

## Plans

- I was originally planning on making this some time of service where it would email the users to remind them that their bill is due soon, but I didn't want to add to the email bloat that we are all accustomed to.
- I am thinking of displaying some charts in the future however possibly to see how your spending may look like a year from now with current subscriptions, etc.
