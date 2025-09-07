# Supabase Authentication Setup

## 1. Create a Supabase Project

1. Go to [supabase.com](https://supabase.com)
2. Sign up or log in
3. Create a new project
4. Choose your organization and project name
5. Set a database password (save this securely)
6. Choose a region close to your users

## 2. Get Your Project Credentials

1. In your Supabase dashboard, go to **Settings** > **API**
2. Copy your **Project URL** and **anon public** key

## 3. Configure Environment Variables

Create a `.env` file in your project root with:

```env
# Supabase Configuration
VITE_SUPABASE_URL=your_project_url_here
VITE_SUPABASE_ANON_KEY=your_anon_key_here

# Weather API Configuration (existing)
VITE_DEFAULT_LAT=40.7128
VITE_DEFAULT_LON=-74.0060
VITE_WEATHER_UNITS=metric
```

## 4. Enable Email Authentication

1. In your Supabase dashboard, go to **Authentication** > **Settings**
2. Under **Auth Providers**, make sure **Email** is enabled
3. Configure your email settings (you can use Supabase's default for testing)

## 5. Test the Authentication

1. Start your development server: `npm run dev`
2. Go to the auth page and try creating an account
3. Check your Supabase dashboard > **Authentication** > **Users** to see the new user

## 6. Optional: Configure Email Templates

1. Go to **Authentication** > **Email Templates**
2. Customize the confirmation and reset password emails
3. Set up your own SMTP server for production

## Features Implemented

✅ **Real Supabase Authentication**
- User registration with email verification
- User login with email/password
- Session management with remember me
- Automatic logout on session expiry
- Real-time auth state updates

✅ **Error Handling**
- Proper error messages for failed login/signup
- Network error handling
- Form validation

✅ **User Experience**
- Loading states during authentication
- Success/error toast notifications
- Automatic navigation after successful login
- Form reset after successful signup

Your authentication is now fully connected to Supabase! 🎉
