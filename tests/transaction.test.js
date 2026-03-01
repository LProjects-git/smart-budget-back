const request = require('supertest');
const app = require('../server');

describe('Tests des Transactions', () => {
  it('devrait refuser l\'accès sans jeton (Token)', async () => {
    const res = await request(app).get('/api/transactions');
    expect(res.statusCode).toEqual(401);
  });
});