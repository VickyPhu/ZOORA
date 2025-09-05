# ZOORA Safari Park 🐯

En webbapplikation där besökare kan boka biljetter till **Zoora Safari Park** och samtidigt upptäcka roliga fakta om djuren och deras aktiviteter under dagen.

Projektet är byggt med **Next.js, React, TailwindCSS, Prisma och Cypress**

## Funktioner

- Visa djurkort med bilder, fakta och aktuella aktiviteter.
- Boka biljetter genom att välja datum och antal biljetter (vuxna/barn).
- Fyll i personuppgifter och få en sammanfattning i en modal.
- Bekräfta bokning → skickas till en **bekräftelsesida**.
- E2E-tester med Cypress:
  - Testar hela användarflödet.
  - Använder `cy.intercept` för att mocka API-anrop.
  - Stöd för test-databas via MongoDB Memory Server.

## Installation

1. Klona repot: ``bash
   git clone <repo-url>

2. Kör `npm install` för att installera alla paket.

## Utveckling

Kör `npm run dev` för att starta utvecklingsservern.

## Testning

Kör `npm test` för att köra Cypress-testerna.

## Databasen
För att publicera databasen kör `npm run push`
För att seeda databasen kör `npm run seed`