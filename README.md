# Checkpoint Web Application

A three-page Express app with **Pug** views and working-hours middleware. Structure matches a typical Express + Pug setup.

## Architecture

```
EXPRESSJS (root)
├── node_modules/
├── public/                 # Static files
│   ├── css/
│   │   └── style.css
│   ├── home.html           # Optional static page
│   └── contact.html        # Optional static page
├── views/                  # Pug templates
│   ├── header.pug          # Nav bar (reusable)
│   ├── footer.pug          # Footer (reusable)
│   ├── home.pug
│   ├── our-services.pug
│   ├── contact.pug
│   └── closed.pug          # Shown outside working hours
├── index.js                # Express server and routes
└── middlewares.js          # Custom middleware (working hours)
```

## Pages

- **Home** (`/`) – Welcome and overview  
- **Our Services** (`/our-services`) – Service offerings  
- **Contact us** (`/contact-us`) – Contact information  

Each page includes the same nav bar (header) and footer via Pug `include`.

## Run

```bash
npm install
npm start
```

Open http://localhost:3000

Outside working hours (Mon–Fri 9–17) you get the “We're Closed” page (HTTP 503).
