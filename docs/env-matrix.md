# Environment variable matrix

Set secrets in the hosting provider's secret/environment settings, never in
frontend source or committed `.env` files. Vite `VITE_*` values are shipped to
the browser and are public by design.

| Service | Variable | Required? | Public/secret | Where |
|---|---|---:|---|---|
| Admin API | `PORT` | Platform-provided; defaults to 5000 locally | Public | Render |
| Admin API | `MONGODB_URI` | Yes | Secret | Render |
| Admin API | `SESSION_SECRET` | Yes, 32+ characters | Secret | Render |
| Admin API | `GATEWAY_ENCRYPTION_KEY` | Yes, 32+ characters | Secret | Render |
| Admin API | `ADMIN_BOOTSTRAP_SECRET` | Optional after initial setup | Secret | Render |
| Admin API | `CLIENT_ORIGIN` | Required for production CORS; defaults to localhost | Public | Render |
| Admin API | `OWNER_CLIENT_ORIGIN` | Optional; defaults to localhost | Public | Render |
| Admin API | `APP_TIMEZONE` | Optional; defaults to UTC | Public | Render |
| Admin API | `PRIVATE_DOCUMENTS_DIR` | Optional | Private path | Render |
| Admin API | `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASSWORD`, `MAIL_FROM` | Optional unless email delivery is enabled | Host/from public; credentials secret | Render |
| Admin API | `SEED_ADMIN_EMAIL`, `SEED_ADMIN_PASSWORD` | Required only when running the seed script | Email public; password secret | Local/staging only |
| Admin frontend | `VITE_API_URL` | Optional; relative `/api` is the production default | Public | Vercel |
| Admin frontend | `VITE_RAZORPAY_KEY_ID`, `VITE_GOOGLE_CLIENT_ID` | Optional per enabled integration | Public | Vercel |
| Owner API | `PORT` | Platform-provided; defaults to 5001 locally | Public | Render |
| Owner API | `MONGODB_URI` | Yes | Secret | Render |
| Owner API | `SESSION_SECRET` | Yes, 32+ characters | Secret | Render |
| Owner API | `SETTINGS_ENCRYPTION_KEY` | Yes, 32+ characters | Secret | Render |
| Owner API | `CLIENT_ORIGIN` | Required for production CORS; defaults to localhost | Public | Render |
| Owner API | `STUDENT_PORTAL_URL`, `STUDENT_PASSWORD_BASE_URL`, `PASSWORD_RESET_BASE_URL` | Optional; defaults to localhost URLs | Public | Render |
| Owner API | `APP_TIMEZONE`, `OWNER_STUDENT_DEV_OUTBOX` | Optional | Public/path | Render |
| Owner API | `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASSWORD`, `MAIL_FROM` | Optional unless email delivery is enabled | Host/from public; credentials secret | Render |
| Owner API | `SEED_OWNER_EMAIL`, `SEED_OWNER_PASSWORD` | Required only when running the seed script | Email public; password secret | Local/staging only |
| Owner frontend | `VITE_API_URL`, `VITE_ADMIN_API_URL` | Optional; relative `/api` defaults where applicable | Public | Vercel |
| Owner frontend | `VITE_RAZORPAY_KEY_ID`, `VITE_GOOGLE_CLIENT_ID` | Optional per enabled integration | Public | Vercel |
| Student API | `PORT` | Platform-provided; defaults to 5002 locally | Public | Render |
| Student API | `MONGODB_URI` | Yes | Secret | Render |
| Student API | `SESSION_SECRET` | Yes, 32+ characters | Secret | Render |
| Student API | `CLIENT_ORIGIN` | Required for production CORS; defaults to localhost | Public | Render |
| Student API | `STUDENT_PASSWORD_BASE_URL`, `STUDENT_PORTAL_URL` | Optional; defaults to localhost URLs | Public | Render |
| Student API | `PAYMENT_MODE` | Optional; currently only `sandbox` is supported | Public | Render |
| Student API | `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASSWORD`, `MAIL_FROM` | Optional unless email delivery is enabled | Host/from public; credentials secret | Render |
| Student API | `SEED_STUDENT_EMAIL`, `SEED_STUDENT_PASSWORD`, `SEED_STUDENT_NAME`, `SEED_OWNER_EMAIL`, `SEED_ORGANIZATION_EMAIL`, `SEED_ORGANIZATION_NAME` | Required as documented by the seed script | Emails/names public; password secret | Local/staging only |
| Student frontend | `VITE_API_URL`, `VITE_RAZORPAY_KEY_ID`, `VITE_GOOGLE_CLIENT_ID` | Optional; relative `/api/student` is the production default | Public | Vercel |

There are no Render manifests in this repository. Configure each service's
build/start commands and environment in the Render dashboard; use the existing
portal `vercel.json` rewrite ordering for the combined Vercel services.
