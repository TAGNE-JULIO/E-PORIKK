import Route from '@ioc:Adonis/Core/Route'

Route.group(() => {
  /*
  |--------------------------------------------------------------------------
  | Authentification Membre
  |--------------------------------------------------------------------------
  */
  Route.post('/auth/login', 'AuthController.login')
  Route.get('/auth/me', 'AuthController.me')
  Route.post('/auth/logout', 'AuthController.logout')
  Route.post('/auth/refresh', 'AuthController.refresh')

  /*
  |--------------------------------------------------------------------------
  | Adhésion Membre (Flux en 3 étapes)
  |--------------------------------------------------------------------------
  */
  Route.post('/memberships/apply', 'AuthController.apply')
  Route.post('/memberships/claim', 'AuthController.claim')
  Route.post('/memberships/pay', 'AuthController.payMembership')

  /*
  |--------------------------------------------------------------------------
  | Espace Membre Personnel & Cotisations Mensuelles
  |--------------------------------------------------------------------------
  */
  Route.get('/member/dashboard', 'MemberDashboardController.dashboard')
  Route.get('/member/contributions', 'MemberDashboardController.contributions')
  Route.post('/member/contributions/pay', 'MemberDashboardController.payContribution')
  Route.patch('/member/profile', 'MemberDashboardController.updateProfile')

  /*
  |--------------------------------------------------------------------------
  | Paiements (Mock & Dons)
  |--------------------------------------------------------------------------
  */
  Route.post('/payments/mock', 'PaymentsController.mock')
  Route.get('/donations', 'DonationsController.index')
  Route.post('/donations', 'DonationsController.store')

  /*
  |--------------------------------------------------------------------------
  | Publications
  |--------------------------------------------------------------------------
  */
  Route.get('/publications', 'PublicationsController.index')
  Route.get('/publications/:id', 'PublicationsController.show')
  Route.post('/publications', 'PublicationsController.store')
  Route.patch('/publications/:id', 'PublicationsController.update')
  Route.delete('/publications/:id', 'PublicationsController.destroy')

  /*
  |--------------------------------------------------------------------------
  | Membres Publics & Annuaire
  |--------------------------------------------------------------------------
  */
  Route.get('/members', 'MembersController.index')
  Route.get('/members/:id', 'MembersController.show')
  Route.post('/members', 'MembersController.store')
  Route.patch('/members/:id', 'MembersController.update')
  Route.delete('/members/:id', 'MembersController.destroy')

  /*
  |--------------------------------------------------------------------------
  | Événements
  |--------------------------------------------------------------------------
  */
  Route.get('/events', 'EventsController.index')
  Route.get('/events/:id', 'EventsController.show')
  Route.post('/events', 'EventsController.store')
  Route.patch('/events/:id', 'EventsController.update')
  Route.delete('/events/:id', 'EventsController.destroy')

  /*
  |--------------------------------------------------------------------------
  | Goodies / Boutique
  |--------------------------------------------------------------------------
  */
  Route.get('/goodies', async ({ response }) => {
    return response.ok({
      data: [
        {
          id: 'g1',
          name: 'T-shirt E-PORIKK',
          description: "T-shirt officiel brodé du logo E-PORIKK. 100% coton.",
          price: 5000,
          currency: 'FCFA',
          image: null,
          available: true,
          category: 'vestimentaire',
        },
        {
          id: 'g2',
          name: 'Mug E-PORIKK',
          description: "Mug en céramique avec le logo de l'association.",
          price: 3000,
          currency: 'FCFA',
          image: null,
          available: true,
          category: 'accessoire',
        },
        {
          id: 'g3',
          name: 'Carnet de notes',
          description: "Carnet A5 aux couleurs de l'E-PORIKK. 100 pages.",
          price: 2000,
          currency: 'FCFA',
          image: null,
          available: false,
          category: 'papeterie',
        },
      ],
      meta: { total: 3, available: 2 },
    })
  })

  /*
  |--------------------------------------------------------------------------
  | Health check
  |--------------------------------------------------------------------------
  */
  Route.get('/health', async ({ response }) => {
    return response.ok({
      status: 'ok',
      service: 'E-PORIKK API',
      timestamp: new Date().toISOString(),
    })
  })
}).prefix('/api')
