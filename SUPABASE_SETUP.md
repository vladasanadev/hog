# Supabase Setup Guide for Hogle

## 📋 Prerequisites
- Supabase account (already created ✅)
- Access to your Supabase project dashboard

---

## Step 1: Get Supabase Credentials

### 1.1 Go to Project Settings
1. Navigate to https://app.supabase.com
2. Select your project (or create a new one)
3. Click on **Settings** (gear icon) in the left sidebar
4. Click on **API**

### 1.2 Copy Your Credentials
You'll need these three values:

```
Project URL: https://[your-project-ref].supabase.co
anon/public key: eyJhbGciOiJ... (long string)
service_role key: eyJhbGciOiJ... (long string - keep secret!)
```

### 1.3 Create `.env.local` File
Create a file called `.env.local` in your project root and add:

```env
NEXT_PUBLIC_SUPABASE_URL=https://[your-project-ref].supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJ...your-anon-key
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJ...your-service-role-key
```

**Important:** 
- Replace the values with your actual credentials
- Never commit `.env.local` to git (it's already in `.gitignore`)

---

## Step 2: Configure Authentication

### 2.1 Enable Email Authentication
1. In Supabase dashboard, go to **Authentication** → **Providers**
2. Make sure **Email** is enabled
3. Configure email settings:
   - **Confirm email**: ON (for production) or OFF (for testing)
   - **Secure email change**: ON
   - **Enable email confirmations**: Toggle based on your needs

### 2.2 Configure Site URL (Important!)
1. Go to **Authentication** → **URL Configuration**
2. Set **Site URL** to: `http://localhost:3000` (for development)
3. Add **Redirect URLs**:
   ```
   http://localhost:3000/auth/callback
   http://localhost:3000/**
   ```

For production, add your production URLs:
   ```
   https://yourdomain.com/auth/callback
   https://yourdomain.com/**
   ```

### 2.3 Enable Google OAuth (Optional but Recommended)

#### A. Create Google OAuth Credentials
1. Go to https://console.cloud.google.com/
2. Create a new project or select existing
3. Go to **APIs & Services** → **Credentials**
4. Click **Create Credentials** → **OAuth client ID**
5. Choose **Web application**
6. Add authorized redirect URIs:
   ```
   https://[your-project-ref].supabase.co/auth/v1/callback
   ```
7. Copy your **Client ID** and **Client Secret**

#### B. Configure in Supabase
1. In Supabase, go to **Authentication** → **Providers**
2. Find **Google** and enable it
3. Paste your **Client ID** and **Client Secret**
4. Save

#### C. Add to Environment Variables
Add to your `.env.local`:
```env
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
```

---

## Step 3: Create Database Schema

### 3.1 Open SQL Editor
1. In Supabase dashboard, go to **SQL Editor**
2. Click **New query**

### 3.2 Run This SQL Script
Copy and paste this entire script, then click **Run**:

```sql
-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Create users profile table (extends Supabase auth.users)
CREATE TABLE public.profiles (
  id UUID REFERENCES auth.users(id) PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  name TEXT,
  avatar_url TEXT,
  subscription_tier TEXT DEFAULT 'free' CHECK (subscription_tier IN ('free', 'basic', 'pro', 'enterprise')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create social_media_accounts table
CREATE TABLE public.social_media_accounts (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  platform TEXT NOT NULL CHECK (platform IN ('x', 'tiktok', 'instagram', 'base')),
  username TEXT NOT NULL,
  access_token TEXT,
  refresh_token TEXT,
  is_connected BOOLEAN DEFAULT true,
  connected_at TIMESTAMPTZ DEFAULT NOW(),
  last_sync_at TIMESTAMPTZ,
  UNIQUE(user_id, platform)
);

-- Create hog_agents table
CREATE TABLE public.hog_agents (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  name TEXT NOT NULL,
  personality JSONB DEFAULT '{}',
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  last_trained_at TIMESTAMPTZ,
  UNIQUE(user_id)
);

-- Create content_posts table
CREATE TABLE public.content_posts (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  title TEXT,
  content TEXT NOT NULL,
  media_url TEXT,
  media_type TEXT CHECK (media_type IN ('video', 'image', 'text')),
  platforms JSONB DEFAULT '[]',
  scheduled_for TIMESTAMPTZ,
  status TEXT DEFAULT 'draft' CHECK (status IN ('draft', 'scheduled', 'published', 'failed')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  published_at TIMESTAMPTZ
);

-- Create engagement_activities table
CREATE TABLE public.engagement_activities (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  agent_id UUID REFERENCES public.hog_agents(id) ON DELETE CASCADE NOT NULL,
  platform TEXT NOT NULL CHECK (platform IN ('x', 'tiktok', 'instagram')),
  type TEXT NOT NULL CHECK (type IN ('comment', 'like', 'share', 'follow')),
  target_user TEXT NOT NULL,
  content TEXT,
  timestamp TIMESTAMPTZ DEFAULT NOW(),
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'completed', 'failed'))
);

-- Enable Row Level Security
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.social_media_accounts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.hog_agents ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.content_posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.engagement_activities ENABLE ROW LEVEL SECURITY;

-- Profiles policies
CREATE POLICY "Users can view own profile" ON public.profiles
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON public.profiles
  FOR UPDATE USING (auth.uid() = id);

-- Social media accounts policies
CREATE POLICY "Users can view own social accounts" ON public.social_media_accounts
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own social accounts" ON public.social_media_accounts
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own social accounts" ON public.social_media_accounts
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own social accounts" ON public.social_media_accounts
  FOR DELETE USING (auth.uid() = user_id);

-- Hog agents policies
CREATE POLICY "Users can view own agents" ON public.hog_agents
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own agents" ON public.hog_agents
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own agents" ON public.hog_agents
  FOR UPDATE USING (auth.uid() = user_id);

-- Content posts policies
CREATE POLICY "Users can view own posts" ON public.content_posts
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own posts" ON public.content_posts
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own posts" ON public.content_posts
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own posts" ON public.content_posts
  FOR DELETE USING (auth.uid() = user_id);

-- Engagement activities policies
CREATE POLICY "Users can view own agent activities" ON public.engagement_activities
  FOR SELECT USING (
    auth.uid() IN (
      SELECT user_id FROM public.hog_agents WHERE id = agent_id
    )
  );

-- Function to create profile on signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email, name, avatar_url)
  VALUES (
    NEW.id,
    NEW.email,
    NEW.raw_user_meta_data->>'name',
    NEW.raw_user_meta_data->>'avatar_url'
  );
  
  -- Create default Hog agent
  INSERT INTO public.hog_agents (user_id, name, personality)
  VALUES (
    NEW.id,
    'Hog Assistant',
    '{"tone": "professional", "interests": [], "writingStyle": "Clear and engaging", "engagementStyle": "moderate", "customPrompts": []}'::jsonb
  );
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger for new user signup
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger for profiles updated_at
CREATE TRIGGER on_profiles_updated
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- Create indexes for better performance
CREATE INDEX idx_social_accounts_user_id ON public.social_media_accounts(user_id);
CREATE INDEX idx_social_accounts_platform ON public.social_media_accounts(platform);
CREATE INDEX idx_hog_agents_user_id ON public.hog_agents(user_id);
CREATE INDEX idx_content_posts_user_id ON public.content_posts(user_id);
CREATE INDEX idx_content_posts_status ON public.content_posts(status);
CREATE INDEX idx_content_posts_scheduled ON public.content_posts(scheduled_for) WHERE status = 'scheduled';
CREATE INDEX idx_engagement_activities_agent_id ON public.engagement_activities(agent_id);
CREATE INDEX idx_engagement_activities_status ON public.engagement_activities(status);
```

### 3.3 Verify Tables Created
1. Go to **Table Editor** in Supabase
2. You should see these tables:
   - `profiles`
   - `social_media_accounts`
   - `hog_agents`
   - `content_posts`
   - `engagement_activities`

---

## Step 4: Test Authentication

### 4.1 Restart Your Dev Server
```bash
# Stop the current server (Ctrl+C)
# Then restart:
npm run dev
```

### 4.2 Test Sign Up
1. Go to http://localhost:3000
2. Click **Get Started** or **Sign In**
3. Click **Sign up** tab
4. Create a test account with:
   - Name: Test User
   - Email: test@example.com
   - Password: test123

### 4.3 Verify in Supabase
1. Go to **Authentication** → **Users** in Supabase
2. You should see your test user
3. Go to **Table Editor** → **profiles**
4. You should see a profile row with your user data
5. Go to **hog_agents** table
6. You should see a default "Hog Assistant" agent created

### 4.4 Test Sign In
1. Sign out from the app
2. Sign in again with your test credentials
3. You should be redirected to the dashboard

### 4.5 Test Google OAuth (if configured)
1. Click "Continue with Google"
2. Complete Google sign-in
3. You should be redirected back to the dashboard

---

## Step 5: Configure Storage (For Phase 3 - Media Upload)

We'll do this later, but here's a preview:

### 5.1 Create Storage Bucket
1. Go to **Storage** in Supabase
2. Click **New bucket**
3. Name: `content-uploads`
4. Make it public (or configure policies)

### 5.2 Set Storage Policies
```sql
-- Allow authenticated users to upload
CREATE POLICY "Users can upload own content"
  ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (bucket_id = 'content-uploads' AND auth.uid()::text = (storage.foldername(name))[1]);

-- Allow users to read own content
CREATE POLICY "Users can view own content"
  ON storage.objects FOR SELECT
  TO authenticated
  USING (bucket_id = 'content-uploads' AND auth.uid()::text = (storage.foldername(name))[1]);
```

---

## ✅ Verification Checklist

Before proceeding, make sure:

- [x] Supabase credentials in `.env.local`
- [x] Email authentication enabled
- [x] Site URL and redirect URLs configured
- [x] Google OAuth configured (optional)
- [x] Database schema created successfully
- [x] All tables visible in Table Editor
- [x] Test user can sign up
- [x] Test user can sign in
- [x] Profile and agent auto-created on signup
- [x] Sign out works correctly
- [x] Protected routes redirect to login when not authenticated

---

## 🐛 Troubleshooting

### Issue: "Invalid API key" error
**Solution:** Double-check your `.env.local` credentials match exactly from Supabase settings

### Issue: Google OAuth doesn't work
**Solution:** 
- Make sure redirect URI in Google Console matches Supabase exactly
- Check that Google OAuth is enabled in Supabase
- Verify client ID and secret are correct

### Issue: Tables not created
**Solution:**
- Make sure you ran the entire SQL script
- Check for errors in SQL Editor
- Try running each CREATE TABLE statement individually

### Issue: Can't access dashboard after login
**Solution:**
- Check browser console for errors
- Verify middleware is working (check `middleware.ts`)
- Make sure `.env.local` variables start with `NEXT_PUBLIC_` for client-side access

### Issue: "Auth session missing" error
**Solution:**
- Clear browser cookies
- Restart dev server
- Re-login

---

## 🎉 Next Steps

Once authentication is working:

1. **Test all auth flows** (signup, login, logout, OAuth)
2. **Proceed to Phase 2** - X (Twitter) Integration
3. **Set up OpenAI** for AI features
4. **Configure Storage** for media uploads

---

## 📚 Resources

- [Supabase Auth Docs](https://supabase.com/docs/guides/auth)
- [Supabase Next.js Guide](https://supabase.com/docs/guides/getting-started/quickstarts/nextjs)
- [Row Level Security Guide](https://supabase.com/docs/guides/auth/row-level-security)

---

*Last Updated: January 2025*
*Phase: 1 - Foundation*

