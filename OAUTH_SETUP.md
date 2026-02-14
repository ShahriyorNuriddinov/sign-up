# OAuth Setup Guide

This application uses GitHub and Google OAuth for authentication. Follow these steps to set up your credentials.

## GitHub OAuth Setup

1. Go to [GitHub Developer Settings](https://github.com/settings/developers)
2. Click "OAuth Apps" → "New OAuth App"
3. Fill in the form:
   - **Application name**: Sign Up App (or your app name)
   - **Homepage URL**: `http://localhost:3000`
   - **Authorization callback URL**: `http://localhost:3000/api/auth/callback/github`
4. Click "Register application"
5. You'll see:
   - **Client ID** - Copy this
   - **Client Secret** - Click "Generate a new client secret" and copy it
6. Add to `.env.local`:
   ```
   GITHUB_ID=your_client_id_here
   GITHUB_SECRET=your_client_secret_here
   ```

## Google OAuth Setup

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing one
3. Enable OAuth 2.0:
   - Go to "APIs & Services" → "Credentials"
   - Click "Create Credentials" → "OAuth client ID"
   - Choose "Web application"
4. Add authorized redirect URIs:
   - `http://localhost:3000/api/auth/callback/google`
   - `http://localhost:3000` (for production, use your domain)
5. Copy:
   - **Client ID**
   - **Client Secret**
6. Add to `.env.local`:
   ```
   GOOGLE_ID=your_client_id_here
   GOOGLE_SECRET=your_client_secret_here
   ```

## NextAuth Secret

Generate a random secret for NextAuth:

```bash
openssl rand -base64 32
```

Or use online generator: https://generate-secret.vercel.app/

Add to `.env.local`:

```
NEXTAUTH_SECRET=your_generated_secret_here
NEXTAUTH_URL=http://localhost:3000
```

## Complete .env.local

Your `.env.local` file should look like:

```
# GitHub OAuth
GITHUB_ID=your_github_client_id
GITHUB_SECRET=your_github_client_secret

# Google OAuth
GOOGLE_ID=your_google_client_id
GOOGLE_SECRET=your_google_client_secret

# NextAuth
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your_random_secret
```

## Testing

1. Install dependencies:

   ```bash
   npm install
   ```

2. Run the development server:

   ```bash
   npm run dev
   ```

3. Open `http://localhost:3000`
4. Click "Sign In" to test GitHub and Google login

## Production Deployment

For production, update:

- `NEXTAUTH_URL` to your production domain
- Update OAuth redirect URLs in GitHub and Google to match your production domain
- Use a secure, random `NEXTAUTH_SECRET`

## Troubleshooting

- **Redirect URL mismatch**: Make sure the callback URLs match exactly in GitHub/Google console
- **Missing credentials**: Verify all environment variables are set in `.env.local`
- **Session not persisting**: Clear browser cookies and refresh
- **CORS errors**: These are normal during development; use proper production URLs for deployment
