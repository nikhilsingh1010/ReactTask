## popx-auth-ui

Modern mobile-style authentication UI built with React and Vite. The interface is designed to look like a phone screen centered in the middle of the desktop viewport.

### Scripts

- **Development**: `npm install` then `npm run dev`
- **Build**: `npm run build`
- **Preview built app**: `npm run preview`

### Running the project locally

1. Install dependencies:

```bash
npm install
```

2. Start the dev server:

```bash
npm run dev
```

3. Open the URL printed in the terminal (usually `http://localhost:5173`).

### Deploying to Vercel

1. Push this project to a Git repository (GitHub, GitLab, or Bitbucket).
2. In the Vercel dashboard, create a **New Project** and import the repository.
3. When asked for the framework, choose **Vite** (or let Vercel detect it automatically).
4. Use the following build settings:
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
5. Click **Deploy**. Vercel will build and host the app; the URL will be shown when the deployment finishes.

### Deploying to Netlify

1. Push this project to a Git repository.
2. In the Netlify dashboard, click **Add new site → Import an existing project**.
3. Connect your repository provider and choose this repo.
4. Set the build settings:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
5. Click **Deploy site**. Netlify will build and deploy; you will get a live URL after the first build succeeds.

