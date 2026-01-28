# Cold Reading - English Learning Web App

An educational web application that demonstrates cold reading techniques to teach English language learners about critical thinking, psychology, and persuasive communication.

## What is Cold Reading?

Cold reading is a set of techniques used by fortune tellers, psychics, and mentalists to give the impression that they know more about a person than they actually do. This app demonstrates these techniques while teaching important vocabulary and concepts in English.

## Features

- Interactive form with personal questions
- "Personalized" predictions using the Barnum Effect
- Educational content explaining cold reading techniques
- Clean, responsive design
- Simple stack for easy deployment

## Technology Stack

- **Backend**: Python Flask (minimal and simple)
- **Frontend**: HTML, CSS, vanilla JavaScript
- **Server**: Gunicorn (for production)

## Local Development

### Prerequisites

- Python 3.8 or higher
- pip (Python package manager)

### Installation

1. Clone or download this repository

2. Install dependencies:
```bash
pip install -r requirements.txt
```

3. Run the application:
```bash
python app.py
```

4. Open your browser and navigate to:
```
http://localhost:5000
```

## Deployment on VPS

### Option 1: Simple Deployment with Gunicorn

1. **Connect to your VPS via SSH:**
```bash
ssh username@your-vps-ip
```

2. **Update system and install Python:**
```bash
sudo apt update
sudo apt install python3 python3-pip python3-venv -y
```

3. **Upload your files to the VPS:**
You can use `scp`, `rsync`, or `git clone`:
```bash
# Using scp from your local machine:
scp -r /path/to/cold-reading username@your-vps-ip:/home/username/
```

4. **Set up the application:**
```bash
cd /home/username/cold-reading
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
```

5. **Run with Gunicorn:**
```bash
gunicorn --bind 0.0.0.0:5000 app:app
```

### Option 2: Production Deployment with systemd (Recommended)

1. **Follow steps 1-4 from Option 1**

2. **Create a systemd service file:**
```bash
sudo nano /etc/systemd/system/coldreading.service
```

3. **Add the following content** (adjust paths and username):
```ini
[Unit]
Description=Cold Reading Flask App
After=network.target

[Service]
User=username
WorkingDirectory=/home/username/cold-reading
Environment="PATH=/home/username/cold-reading/venv/bin"
ExecStart=/home/username/cold-reading/venv/bin/gunicorn --bind 0.0.0.0:5000 --workers 3 app:app
Restart=always

[Install]
WantedBy=multi-user.target
```

4. **Enable and start the service:**
```bash
sudo systemctl enable coldreading
sudo systemctl start coldreading
sudo systemctl status coldreading
```

### Option 3: With Nginx Reverse Proxy (Most Professional)

1. **Follow Option 2 steps 1-4**

2. **Install Nginx:**
```bash
sudo apt install nginx -y
```

3. **Create Nginx configuration:**
```bash
sudo nano /etc/nginx/sites-available/coldreading
```

4. **Add this configuration:**
```nginx
server {
    listen 80;
    server_name your-domain.com;  # or your VPS IP

    location / {
        proxy_pass http://127.0.0.1:5000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    }

    location /static {
        alias /home/username/cold-reading/static;
    }
}
```

5. **Enable the site:**
```bash
sudo ln -s /etc/nginx/sites-available/coldreading /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

6. **Configure firewall:**
```bash
sudo ufw allow 'Nginx Full'
sudo ufw enable
```

### Adding HTTPS with Let's Encrypt (Optional but Recommended)

```bash
sudo apt install certbot python3-certbot-nginx -y
sudo certbot --nginx -d your-domain.com
```

## Project Structure

```
cold-reading/
├── app.py                  # Flask application
├── requirements.txt        # Python dependencies
├── README.md              # This file
├── static/
│   └── style.css          # CSS styling
└── templates/
    ├── index.html         # Main form page
    ├── result.html        # Prediction results
    └── learn.html         # Educational content
```

## Educational Purpose

This application is designed to:
- Teach vocabulary related to psychology and personality
- Demonstrate persuasive language techniques
- Encourage critical thinking
- Show how vague statements can seem personal (Barnum Effect)
- Provide practice reading and understanding English in context

## How It Works

1. User fills out a form with personal questions
2. The app generates "predictions" using pre-written general statements
3. These statements use the Barnum Effect - vague enough to apply to most people
4. The app then reveals the technique, teaching the user about critical thinking
5. An educational page explains the psychology behind cold reading

## Customization

### Adding More Predictions

Edit `app.py` and add statements to these lists:
- `PERSONALITY_PREDICTIONS`
- `PAST_PREDICTIONS`
- `FUTURE_PREDICTIONS`
- `ADVICE`

### Changing Styles

Edit `static/style.css` to customize colors, fonts, and layout.

### Adding Questions

Edit `templates/index.html` to add more form questions.

## Troubleshooting

**Port already in use:**
```bash
# Find and kill the process using port 5000
sudo lsof -i :5000
sudo kill -9 <PID>
```

**Permission denied:**
```bash
# Make sure your user has permission to the directory
sudo chown -R username:username /home/username/cold-reading
```

**Service won't start:**
```bash
# Check logs
sudo journalctl -u coldreading -n 50
```

## License

This is an educational project. Feel free to use and modify for teaching purposes.

## Contributing

Suggestions for improvements are welcome! Consider adding:
- More prediction variations
- Additional educational content
- Multiple language support
- User feedback system
- Analytics to see which predictions seem most "accurate" to users
