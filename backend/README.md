# Geeta for GenZ - Backend

This is the FastAPI-based backend system for "Geeta for GenZ", integrated with Supabase for authentication, PostgreSQL database, and object storage. 

## Tech Stack
* Python 3.11+
* FastAPI
* Supabase (Auth, Postgres, Storage)
* Pydantic v2
* Slowapi (Rate limits)

## Installation & Local Setup

1. **Install Virtual Environment**
   ```bash
   python -m venv venv
   source venv/Scripts/activate  # On Windows: venv\Scripts\activate
   ```

2. **Install Dependencies**
   ```bash
   pip install -r requirements.txt
   ```

3. **Configure Environment Variables**
   Create a `.env` file in the `backend` folder and populate it (see `.env.example`).
   ```bash
   cp .env.example .env
   ```

4. **Run the Uvicorn Server**
   ```bash
   uvicorn app.main:app --reload
   ```
   *Your API will now be running on `http://localhost:8000`*

## Supabase Setup Instructions

Follow these step-by-step instructions:

#### 1. Creating a Supabase Project
* Go to [Supabase](https://supabase.com/).
* Click "New Project" and follow the creation wizard. 

#### 2. Get API Keys
* Inside your Supabase Dashboard, go to **Project Settings** -> **API**.
* Copy the `Project URL` (`SUPABASE_URL`).
* Copy the `anon` `public` API key (`SUPABASE_ANON_KEY`).
* Copy the `service_role` `secret` key (`SUPABASE_SERVICE_ROLE_KEY`).
* Under **Project Settings** -> **API**, scroll down to find the `JWT Secret` (`SUPABASE_JWT_SECRET`).

#### 3. Setting Up the Database
* Go to the **SQL Editor** in your Supabase Dashboard.
* Open `supabase_schema.sql` (found in the root folder of this codebase).
* Copy the code and paste it into the SQL console.
* Click **Run**. This will create the `profiles` table, the user RLS policies, and the User Creation Trigger automatically linking your API.

#### 4. Setting up Storage
* Go to **Storage** in the Supabase Dashboard.
* Create a new bucket named `avatars`. Make sure to set it to **Public**.

#### 5. Enabling Google OAuth
* Access the [Google Cloud Console](https://console.cloud.google.com/).
* Create a new project.
* Navigate to **APIs & Services** -> **Credentials**.
* Create a new OAuth Custom Client ID, select "Web Application".
* For **Authorized JavaScript origins**, input your Supabase Project URL.
* For **Authorized redirect URIs**, input the callback URL available in your Supabase Auth Providers list.
* Save the `Google Client ID` and `Google Secret`.
* Go to your **Supabase Dashboard** -> **Authentication** -> **Providers**.
* Enable Google and deploy your updated Client ID and Secret.

## Testing Your Backend

You can test out endpoints (and their rate limits) via your self-documenting FastAPI Swagger portal:
`http://localhost:8000/docs`

Ensure the backend `.env` variables correctly reflect local testing URLs and the correct Supabase instance variables!
