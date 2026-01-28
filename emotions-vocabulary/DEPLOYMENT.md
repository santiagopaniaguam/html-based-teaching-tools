# Deployment Instructions for Emotions Vocabulary App

## Overview
This guide explains how to deploy the emotions-vocabulary app at `amigoslearn.com/emotions-vocabulary`.

## Prerequisites
- Nginx web server installed and running
- Root or sudo access to modify nginx configuration
- The application files deployed to `/home/emotions-vocabulary`

## Deployment Steps

### 1. Include the Configuration in Your Main Nginx Config

You have two options:

#### Option A: Add to Existing Server Block
Edit your existing nginx configuration for `amigoslearn.com` (usually at `/etc/nginx/sites-available/amigoslearn.com` or `/etc/nginx/conf.d/amigoslearn.com.conf`) and add the location block:

```nginx
server {
    listen 80;
    server_name amigoslearn.com www.amigoslearn.com;

    # ... your existing configuration ...

    # Emotions Vocabulary App
    location /emotions-vocabulary {
        alias /home/emotions-vocabulary;
        index index.html;

        # Handle trailing slashes
        location = /emotions-vocabulary {
            return 301 /emotions-vocabulary/;
        }

        try_files $uri $uri/ =404;

        # Caching for static assets
        location ~* \.(css|js|html)$ {
            alias /home/emotions-vocabulary;
            expires 7d;
            add_header Cache-Control "public, max-age=604800";
            add_header X-Content-Type-Options nosniff;
        }

        # Security headers
        add_header X-Frame-Options "SAMEORIGIN" always;
        add_header X-Content-Type-Options "nosniff" always;
        add_header X-XSS-Protection "1; mode=block" always;
    }

    # ... rest of your configuration ...
}
```

#### Option B: Include the Config File
Add an include directive in your main server block:

```nginx
server {
    listen 80;
    server_name amigoslearn.com www.amigoslearn.com;

    # ... your existing configuration ...

    include /home/emotions-vocabulary/nginx.conf;

    # ... rest of your configuration ...
}
```

### 2. Test the Configuration

```bash
sudo nginx -t
```

This will check for syntax errors in your nginx configuration.

### 3. Reload Nginx

If the test passes, reload nginx to apply the changes:

```bash
sudo systemctl reload nginx
# or
sudo service nginx reload
```

### 4. Verify Deployment

Visit `http://amigoslearn.com/emotions-vocabulary/` in your browser. You should see the Emotions Visualizations menu page.

## File Permissions

Ensure nginx can read the application files:

```bash
# Set appropriate permissions
sudo chown -R www-data:www-data /home/emotions-vocabulary
sudo chmod -R 755 /home/emotions-vocabulary
```

Note: Replace `www-data` with your nginx user if different (check with `ps aux | grep nginx`)

## HTTPS Configuration

If you're using HTTPS (recommended), make sure the location block is also in your SSL server block:

```nginx
server {
    listen 443 ssl http2;
    server_name amigoslearn.com www.amigoslearn.com;

    # SSL configuration...
    ssl_certificate /path/to/certificate.crt;
    ssl_certificate_key /path/to/private.key;

    # Include the emotions-vocabulary location
    include /home/emotions-vocabulary/nginx.conf;

    # ... rest of SSL configuration ...
}
```

## Troubleshooting

### 404 Not Found
- Verify the alias path is correct: `/home/emotions-vocabulary`
- Check file permissions (nginx user needs read access)
- Ensure all files exist in the directory

### CSS/JS Not Loading
- Check browser console for errors
- Verify all resource paths are relative (not absolute)
- Clear browser cache

### Access Denied
- Check file permissions: `ls -la /home/emotions-vocabulary`
- Verify nginx user can access the directory
- Check SELinux/AppArmor if enabled

## Application Files

The app consists of these files:
- `index.html` - Main menu page
- `tree.html` - Emotions tree visualization
- `wheel.html` - Plutchik's wheel visualization
- `style.css` - Tree page styles
- `script.js` - Tree page logic
- `wheel-style.css` - Wheel page styles
- `wheel-script.js` - Wheel page logic

All paths in the application are relative, so they will work correctly at the `/emotions-vocabulary` subpath.

## Support

If you encounter issues:
1. Check nginx error logs: `sudo tail -f /var/log/nginx/error.log`
2. Check nginx access logs: `sudo tail -f /var/log/nginx/access.log`
3. Verify your nginx version supports the `alias` directive: `nginx -v`
