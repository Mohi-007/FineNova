# Fine Nova AI Instagram Marketing Automation Setup Guide

This guide details the complete configuration for the autonomous daily Instagram marketing pipeline. The workflow runs on a daily schedule, reads the next product from Fine Nova, creates an engaging marketing copy using Google Gemini 1.5/2.0 Flash, renders a high-resolution marketing creative, uploads it to Cloudinary, and publishes directly to your Instagram Business account via the Meta Graph API.

---

## 1. Prerequisites & Required Accounts

| Service | Purpose | Cost / Tier |
| :--- | :--- | :--- |
| **Google Gemini API** | Crafts marketing copy & hashtags | Free tier available via [Google AI Studio](https://aistudio.google.com/) |
| **Meta Graph API** | Publishes posts to Instagram Business | Free |
| **Cloudinary** | Image hosting & transformation for Meta CDN fetching | Free tier (25 Monthly Credits) |
| **n8n / Make.com** | Workflow orchestrator | Free self-hosted (n8n Docker) or Make.com Free plan |

---

## 2. Meta Instagram Graph API Configuration

Instagram automated feed publishing requires an **Instagram Professional (Business or Creator) Account** connected to a **Facebook Page**.

### Step 2.1: Convert Instagram Account
1. Open Instagram App > Settings > Account Type > **Switch to Professional / Business Account**.
2. Connect your Instagram Business Account to a Facebook Page you manage.

### Step 2.2: Create a Meta Developer App
1. Go to [developers.facebook.com](https://developers.facebook.com/) and click **Create App**.
2. Select **Other** > App Type: **Business**.
3. Under Add Products, select **Instagram Graph API**.
4. In the App Dashboard, go to **Tools > Graph API Explorer**.
5. Request the following permissions:
   - `instagram_basic`
   - `instagram_content_publish`
   - `pages_show_list`
   - `pages_read_engagement`
6. Click **Generate Access Token** and approve permissions.

### Step 2.3: Obtain Long-Lived Token & Business ID
1. Exchange your short-lived token for a 60-day Long-Lived User Token via:
   ```http
   GET https://graph.facebook.com/v21.0/oauth/access_token?
     grant_type=fb_exchange_token&
     client_id={your-app-id}&
     client_secret={your-app-secret}&
     fb_exchange_token={short-lived-token}
   ```
2. Retrieve your `INSTAGRAM_BUSINESS_ACCOUNT_ID` by querying:
   ```http
   GET https://graph.facebook.com/v21.0/me/accounts?access_token={long-lived-token}
   ```

---

## 3. Zero-Cost Image Generation Alternatives

Per requirement: *If an image generation free tier is unavailable, use an available zero-cost alternative and clearly explain it.*

Fine Nova supports three 100% zero-cost creative generation alternatives:

1. **Direct Authentic Product Photography (Recommended)**:
   - Uses the seeded high-resolution neutral-background product photographs already present in `SEEDED_PRODUCTS`.
   - Formatted dynamically by Cloudinary with a brand banner overlay:
     ```
     https://res.cloudinary.com/{cloud_name}/image/upload/w_1080,h_1080,c_pad,b_rgb:102B46/l_text:Inter_48_bold:Fine%20Nova,co_rgb:55C8D8,g_north_west,x_60,y_60/{product_image_url}
     ```
   - **Cost: $0.00**.

2. **Pollinations.ai Free Image API**:
   - Zero-key, open-source AI image generation API:
     ```
     https://image.pollinations.ai/prompt/Commercial%20water%20purifier%20dispenser%20in%20modern%20kitchen%20Fine%20Nova%20clean%20lighting?width=1080&height=1080&nologo=true
     ```
   - **Cost: $0.00** (No API key needed).

3. **Hugging Face Free Inference API**:
   - Free SDXL / FLUX model inference using standard free user token:
     `https://api-inference.huggingface.co/models/stabilityai/stable-diffusion-xl-base-1.0`

---

## 4. How to Import the Workflow into n8n

1. Launch your n8n instance (self-hosted or n8n cloud).
2. Go to **Workflows > Import from File**.
3. Select `workflows/n8n-daily-instagram-marketing.json`.
4. Configure the following Environment Variables or Node Credentials:
   - `GEMINI_API_KEY`: Your key from Google AI Studio.
   - `CLOUDINARY_CLOUD_NAME`: Your Cloudinary cloud name.
   - `INSTAGRAM_BUSINESS_ACCOUNT_ID`: Your numerical IG Business ID.
   - `META_ACCESS_TOKEN`: Your Meta Long-Lived Access Token.
5. Toggle the workflow to **Active**.
6. The workflow will now trigger every morning at 09:00 AM IST autonomously.

---

## 5. In-App Administrative Testing & Previews

To preview copy generation or test-publish without waiting for the daily cron:
1. Log in to the Admin Panel (`/admin/dashboard`).
2. Click **AI Instagram Marketing** (`/admin/marketing`).
3. Select any of the 50+ seeded water purification products.
4. Click **Regenerate with Gemini AI** to inspect copy.
5. Click **Publish / Run Automation Step** to test the pipeline and view real-time entry in the Firestore publication audit log.
