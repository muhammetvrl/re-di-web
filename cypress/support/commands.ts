// ***********************************************
// This example commands.ts shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************

// Add custom command types
// You can move this to a separate index.d.ts if you have many commands

// declare global {
//   namespace Cypress {
//     interface Chainable {
//       login(email: string, password: string): Chainable<void>
//     }
//   }
// }

// Cypress.Commands.add(
//   'login',
//   (email: string, password: string) => {
//     cy.request('POST', '/api/login', { email, password })
//       .then((resp) => {
//         window.localStorage.setItem('authToken', resp.body.token)
//       })
//   }
// )

// Example usage:
// cy.login('user@email.com', 'password123') 