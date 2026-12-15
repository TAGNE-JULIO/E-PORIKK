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
          eventDate: '2026-03-07',
          title: 'Assemblée Générale Constitutive à la MACBY',
          summary: 'Adoption des statuts, installation formelle du bureau exécutif et présentation du plan d\'action à la MACBY.',
          body: 'Moment fondateur du mandat 2026 tenu le samedi 7 mars 2026 à la Maison de la Culture Bandjoun de Yaoundé devant les membres fondateurs et élites.',
          tags: ['Réalisé 2026', 'Gouvernance', 'MACBY'],
          status: 'published',
        },
        {
          section: 'projects',
          eventDate: '2026-07-01',
          title: 'Programme de stages académiques : SABC & Afriland First Bank',
          summary: 'Placement de 2 élèves-ingénieurs du Koung-Khi avec 100 % de retours positifs.',
          body: 'Grâce à l\'appui des élites et du bureau exécutif, deux étudiants polytechniciens ont effectué leur stage à la SABC et à Afriland First Bank.',
          tags: ['Réalisé 2026', 'SABC', 'Afriland First Bank'],
          status: 'published',
        },
        {
          section: 'achievements',
          eventDate: '2026-09-01',
          title: 'Légalisation préfectorale & Digitalisation E-PORIKK',
          summary: 'Procédure de légalisation engagée à la préfecture de Bandjoun et déploiement du site web officiel.',
          body: 'Structuration juridique et mise en ligne du site institutionnel, de l\'espace membres et de la page Facebook officielle.',
          tags: ['Bilan 2026', 'Bandjoun', 'Numérique'],
          status: 'published',
        },
      ])
    }

    const existingMembers = await Member.query().limit(1)
    if (existingMembers.length === 0) {
      await Member.createMany([
        {
          name: 'DJOMO NOUAYOU Céleste Bryan',
          email: 'president@eporikk.org',
          role: 'Président',
          department: 'Génie Informatique · 4ème année',
          bio: 'Président du mandat 2026 et élève-ingénieur en Génie Informatique à l\'ENSPY.',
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
          title: 'Projet Excellence : sensibilisation au concours ENSPY',
          description: 'Descente dans les lycées du Koung-Khi auprès des futurs bacheliers scientifiques.',
          location: 'Établissements secondaires du Koung-Khi',
          eventDate: '2027-02-20',
          eventTime: '09:00',
          tags: ['Projet Excellence', 'ENSPY', 'Koung-Khi'],
          status: 'published',
        },
        {
          title: 'Centre de préparation aux concours de Bayangam',
          description: 'Ouverture en septembre 2027 en partenariat avec la mairie et les élites locales.',
          location: 'Arrondissement de Bayangam',
          eventDate: '2027-09-04',
          eventTime: '08:00',
          tags: ['Bayangam', 'Concours', 'Partenariat'],
          status: 'published',
        },
      ])
    }
  }
}
