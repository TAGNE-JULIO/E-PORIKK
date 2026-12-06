import BaseSeeder from '@ioc:Adonis/Lucid/Seeder'
import Publication from 'App/Models/Publication'
import Member from 'App/Models/Member'
import Event from 'App/Models/Event'

export default class DatabaseSeeder extends BaseSeeder {
  public async run() {
    const existingPublications = await Publication.query().limit(1)
    if (existingPublications.length === 0) {
      await Publication.createMany([
        {
          section: 'projects',
          eventDate: '2024-01-01',
          title: 'Application Koung-Khi',
          summary: 'Plateforme numérique dédiée aux langues, à la culture et à l\'histoire du Koung-Khi.',
          body: 'Description complète de l\'application Koung-Khi incluant ses fonctionnalités, son impact et sa vision.',
          tags: ['Culture', 'Langues', 'Numérique'],
          status: 'published',
        },
        {
          section: 'projects',
          eventDate: '2024-02-01',
          title: 'Festival Racines Koung-Khi',
          summary: 'Grand rendez-vous culturel pour célébrer les traditions et les savoir-faire.',
          body: 'Description complète du festival, ses objectifs et son programme.',
          tags: ['Événement', 'Patrimoine'],
          status: 'published',
        },
        {
          section: 'achievements',
          eventDate: '2024-03-01',
          title: 'Concours de projet – Journée industrielle',
          summary: 'Premier prix et second prix lors de la compétition nationale d\'innovation.',
          body: 'Détails sur notre victoire au concours de projet de la Journée industrielle 2024.',
          tags: ['Prix', 'Innovation'],
          status: 'published',
        },
      ])
    }

    const existingMembers = await Member.query().limit(1)
    if (existingMembers.length === 0) {
      await Member.createMany([
        {
          name: 'Armand Nguema',
          email: 'armand@eporikk.org',
          role: 'Président',
          department: 'Bureau exécutif',
          bio: 'Pilote la vision et la gouvernance de l\'association.',
          status: 'active',
        },
        {
          name: 'Aline Fongang',
          email: 'aline@eporikk.org',
          role: 'Secrétaire générale',
          department: 'Bureau exécutif',
          bio: 'Coordination des instances et rigueur organisationnelle.',
          status: 'active',
        },
        {
          name: 'Loïc Tchoumi',
          email: 'loic@eporikk.org',
          role: 'Trésorier',
          department: 'Bureau exécutif',
          bio: 'Gestion financière rigoureuse et transparente.',
          status: 'active',
        },
      ])
    }

    const existingEvents = await Event.query().limit(1)
    if (existingEvents.length === 0) {
      await Event.createMany([
        {
          title: 'Hackathon Koung-Khi 2024',
          description: 'Marathon de code de 24h centré sur des solutions à impact social pour le Koung-Khi.',
          location: 'ENSPY, Yaoundé',
          eventDate: '2024-11-15',
          eventTime: '08:00',
          tags: ['Hackathon', 'Tech', 'Innovation'],
          status: 'published',
        },
        {
          title: 'Festival des Racines',
          description: 'Festival culturel célébrant les traditions, la musique et la gastronomie du Koung-Khi.',
          location: 'Bafoussam',
          eventDate: '2024-12-05',
          eventTime: '10:00',
          tags: ['Culture', 'Patrimoine'],
          status: 'published',
        },
      ])
    }
  }
}
