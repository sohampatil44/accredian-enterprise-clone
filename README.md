# Accredian Enterprise — Partial Clone (Assignment Submission)

A partial clone of the [Accredian Enterprise](https://enterprise.accredian.com/) landing page, built with **Next.js (App Router)** and **Tailwind CSS**, as a Full Stack Developer Intern assignment.

> This is an unofficial, educational project and is not affiliated with or endorsed by Accredian.

---

## 🔗 Links

- **Live deployed link:** accredian-enterprise-clone-xi-ecru vercel.app

- **GitHub repo:** https://github.com/sohampatil44/accredian-enterprise-clone.git

---

## 🛠 Tech Stack

- **Next.js 14** (App Router)
- **React** functional components + hooks (`useState`)
- **Tailwind CSS** for styling
- **Next.js Route Handlers** (`app/api/lead/route.js`) for the mock lead-capture API
- Deployed on **Vercel**

---

## 📁 Project Structure

```
app/
  layout.js          → root layout, metadata
  page.js             → assembles all landing page sections
  globals.css         → Tailwind base styles
  api/lead/route.js   → POST/GET route handler for the lead capture form
components/
  Navbar.jsx          → sticky nav with mobile hamburger menu
  Hero.jsx            → hero/banner section
  Programs.jsx        → program offering cards
  WhyUs.jsx           → value proposition section
  Testimonials.jsx    → success stories section
  Partners.jsx        → partner "logo" strip
  LeadForm.jsx         → controlled form, calls /api/lead
  Footer.jsx          → footer with link columns
  SectionHeading.jsx  → reusable heading (eyebrow + title + subtitle)
  Card.jsx            → reusable icon/title/description card
```

Components are split so that `SectionHeading` and `Card` are reused across multiple sections instead of duplicating markup.

---

## 🚀 Setup Instructions

1. **Clone the repo**
   ```bash
   git clone https://github.com/sohampatil44/accredian-enterprise-clone.git
   
   cd accredian-enterprise
   ```
2. **Install dependencies**
   ```bash
   npm install
   ```
3. **Run the dev server**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000).
4. **Build for production** (optional local check)
   ```bash
   npm run build && npm start
   ```

### Deploying to Vercel

1. Push this project to a GitHub repository.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repo.
3. Framework preset: **Next.js** (auto-detected). No environment variables are required.
4. Click **Deploy**.

---

## 🧠 Approach Taken

1. Reviewed the reference site's structure (nav, hero, programs/offerings, value proposition, testimonials, partner logos, contact/lead capture, footer) and rebuilt it as **original content and layout**, not a pixel copy — placeholder copy, colors, and imagery are my own.
2. Built it **mobile-first** with Tailwind's responsive utilities (`sm:`, `md:`, `lg:`), tested at mobile and desktop widths.
3. Extracted repeated UI into reusable components (`SectionHeading`, `Card`) rather than duplicating JSX across sections.
4. Used anchor-link navigation (`#programs`, `#why-us`, etc.) with `scroll-behavior: smooth` for smooth in-page navigation from the navbar.
5. Implemented a **lead capture form** (bonus) as a client component using `useState` for controlled inputs and fetch-based submission, with basic client + server-side validation.
6. Built a **Next.js Route Handler** (`/api/lead`) that validates the payload and stores submissions in an in-memory array for the demo, logging each lead to the server console. This is clearly commented as a mock store — a real implementation would persist to a database.

---

## 🤖 AI Usage Explanation

I used Claude during development. Specifically:

**Where AI helped:**
- Scaffolding the overall Next.js App Router project structure (file layout, `app/` vs `components/` split).
- Generating first-draft JSX/Tailwind markup for each section (Navbar, Hero, Programs, WhyUs, Testimonials, Partners, Footer) based on the general shape of enterprise/B2B landing pages.
- Writing the lead-capture form's client-side state handling and the corresponding API route with validation logic.
- Drafting this README's structure.

**What I modified/reviewed manually:**
- Rewrote/adjusted copy so it isn't a direct copy of the reference site's wording.
- Adjusted spacing, color palette, and component breakpoints to check responsive behavior at mobile and desktop sizes.
- Verified the API route's validation logic (required fields, email regex) and error handling paths.
- Ran `npm run build` locally to confirm the project compiles cleanly before submission, and fixed the dependency version to a patched Next.js release.
- Decided what to keep as static/mock data (partner names, testimonials) vs. what needed real interactivity (the lead form).

---

## 🔮 Improvements With More Time

- Replace the in-memory lead store with a real database (e.g., Postgres via Prisma, or a lightweight service like Airtable/Supabase) so submissions persist across deployments.
- Add form success/error states with toast notifications instead of inline text.
- Add scroll-triggered entrance animations (e.g., Framer Motion) for section reveals.
- Pull program/testimonial data from a small CMS or JSON file so content editors don't need to touch component code.
- Add automated tests (unit tests for the API route validation, component tests for the form).
- Add an actual image/illustration set and a more refined design system (spacing scale, type scale) instead of Tailwind defaults.
- Add basic SEO improvements (Open Graph tags, sitemap.xml, robots.txt).
