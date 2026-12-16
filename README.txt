Gorbamine — ساخته شده توسط پوریا باغبان نیازپور

اگر در Cloudflare Pages از بخش Build استفاده می‌کنید:
- Build command را خالی بگذارید یا `npx wrangler deploy` استفاده کنید.
- Build output directory را روی `public` (یا `.` اگر مستقیماً از ریشه استفاده می‌کنید) قرار دهید.
- مطمئن شوید پوشه `public` شامل `index.html` است تا خطای عدم تشخیص پوشه فایل‌های استاتیک رخ ندهد.
