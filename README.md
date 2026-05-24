# Otur sür – Car Rental App

## Project Structure

```
otur-sur/
├── src/
│   ├── app/
│   │   ├── globals.css          # Global styles + Tailwind
│   │   ├── layout.tsx           # Root layout (Inter font + SEO)
│   │   └── page.tsx             # Main page (assembles all components)
│   └── components/
│       ├── Navbar.tsx           # Top navigation bar
│       ├── Breadcrumbs.tsx      # Breadcrumb navigation
│       ├── BookingCard.tsx      # Booking form with price calculator
│       ├── VehicleCard.tsx      # Car display with color selector
│       ├── DealerCard.tsx       # Dealer info + contact buttons
│       └── VehicleInfo.tsx      # Specs, condition, repair history
├── public/
│   ├── corvette-c8.png          # AI-generated Corvette image
│   └── dealer-logo.png          # AI-generated dealer logo
└── package.json
```

## Running the App

```bash
node "C:\Program Files\nodejs\node_modules\npm\bin\npm-cli.js" run dev
```

Open: http://localhost:3000
