# AI Shorts Generator SaaS

Production-ready full-stack AI Shorts Generator SaaS built with Next.js 15, TypeScript, TailwindCSS, Supabase, and FFmpeg.

## Features

- Email/password + Google authentication
- Protected dashboard and admin panel
- Upload long videos or paste YouTube URLs
- AI-generated vertical shorts with captions, thumbnails, and analytics
- Stripe subscription plans with usage-based credits
- Supabase database, storage, and authentication
- Docker and Vercel compatible deployment

## Quick Start

1. Copy `.env.example` to `.env` and fill in your keys.
2. Install dependencies: `npm install`
3. Run development server: `npm run dev`
4. Build: `npm run build`

## Supabase Setup

Apply the schema in `supabase/migrations/001_init.sql` using the Supabase SQL editor.

## Deployment

- Deploy to Vercel with environment variables
- Use `Dockerfile` for containerized deployments
- Use `docker-compose up --build` for local development

## Project Structure

- `app/` - Next.js App Router pages and API routes
- `components/` - Reusable UI components
- `lib/` - API clients and helper utilities
- `supabase/migrations/` - database schema and RLS policies

## Notes

This project includes modular backend routes and AI integration points for scalable production use.
