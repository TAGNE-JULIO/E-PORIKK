import type { HttpContextContract } from '@ioc:Adonis/Core/HttpContext'
import Member from 'App/Models/Member'
import Contribution from 'App/Models/Contribution'
import Event from 'App/Models/Event'
import { AuthService } from 'App/Services/AuthService'
import { DateTime } from 'luxon'
import crypto from 'node:crypto'

const MONTH_NAMES = [
  'Janvier',
  'Février',
  'Mars',
  'Avril',
  'Mai',
  'Juin',
  'Juillet',
  'Août',
  'Septembre',
  'Octobre',
  'Novembre',
  'Décembre',
]

export default class MemberDashboardController {
  /**
   * Vue d'ensemble du Dashboard Membre
   */
  public async dashboard({ request, response }: HttpContextContract) {
    const authHeader = request.header('Authorization')
    const member = await AuthService.authenticateMember(authHeader)

    if (!member) {
      return response.unauthorized({ message: 'Veuillez vous connecter pour accéder à votre espace.' })
    }

    const currentYear = new Date().getFullYear()
    const currentMonth = new Date().getMonth() + 1 // 1-12

    // Récupérer toutes les cotisations de l'année en cours
    const contributions = await Contribution.query()
      .where('member_id', member.id)
      .where('year', currentYear)
      .orderBy('month', 'asc')

    const paidMap = new Map<number, Contribution>()
    contributions.forEach((c) => {
      if (c.status === 'paid') {
        paidMap.set(c.month, c)
      }
    })

    // Construire le calendrier des 12 mois
    const monthsStatus = MONTH_NAMES.map((name, index) => {
      const monthNum = index + 1
      const isPaid = paidMap.has(monthNum)
      const contribution = paidMap.get(monthNum)

      let state: 'paid' | 'current' | 'late' | 'upcoming' = 'upcoming'
      if (isPaid) {
        state = 'paid'
      } else if (monthNum === currentMonth) {
        state = 'current'
      } else if (monthNum < currentMonth) {
        state = 'late'
      } else {
        state = 'upcoming'
      }

      return {
        month: monthNum,
        name,
        state,
        amountFcfa: contribution ? contribution.amountFcfa : 2000,
        paidAt: contribution?.paidAt?.toISODate() || null,
        reference: contribution?.transactionReference || null,
      }
    })

    const totalPaidFcfa = contributions
      .filter((c) => c.status === 'paid')
      .reduce((acc, curr) => acc + curr.amountFcfa, 0)

    const paidCount = paidMap.size
    const isUpToDate = paidMap.has(currentMonth)

    // Récupérer les prochains événements
    const upcomingEvents = await Event.query()
      .where('event_date', '>=', DateTime.now().toISODate() || '')
      .orderBy('event_date', 'asc')
      .limit(3)

    return response.ok({
      member: {
        id: member.id,
        name: member.name,
        firstName: member.firstName,
        lastName: member.lastName,
        email: member.email,
        phone: member.phone,
        matricule: member.matricule || `EP-2026-${member.id.toString().padStart(4, '0')}`,
        department: member.department || 'Génie Informatique',
        level: member.level || 'Élève Ingénieur',
        role: member.role || 'Membre actif',
        imageUrl: member.imageUrl,
        bio: member.bio,
        membershipFeePaid: member.membershipFeePaid,
        memberSince: member.createdAt.toFormat('yyyy'),
      },
      stats: {
        year: currentYear,
        totalPaidFcfa,
        paidCount,
        totalMonths: 12,
        isUpToDate,
        monthlyRateFcfa: 2000,
      },
      months: monthsStatus,
      digitalCard: {
        title: 'CARTE DE MEMBRE OFFICIELLE',
        association: 'E-PORIKK • Association des Polytechniciens du Koung-Khi',
        matricule: member.matricule || `EP-2026-${member.id.toString().padStart(4, '0')}`,
        holderName: member.name,
        department: member.department || 'ENSPY - Polytechnique',
        status: isUpToDate ? 'EN RÈGLE / ACTIF' : 'COTISATION À JOUR REQUISE',
        validUntil: `31/12/${currentYear}`,
        qrValidationCode: `EPORIKK-VERIF-${member.id}-${currentYear}-${member.matricule || 'STD'}`,
      },
      upcomingEvents,
    })
  }

  /**
   * Historique des cotisations du membre
   */
  public async contributions({ request, response }: HttpContextContract) {
    const authHeader = request.header('Authorization')
    const member = await AuthService.authenticateMember(authHeader)

    if (!member) {
      return response.unauthorized({ message: 'Non autorisé.' })
    }

    const list = await Contribution.query()
      .where('member_id', member.id)
      .orderBy('year', 'desc')
      .orderBy('month', 'desc')

    return response.ok(list)
  }

  /**
   * Régler une cotisation mensuelle (Mobile Money ou Carte)
   */
  public async payContribution({ request, response }: HttpContextContract) {
    const authHeader = request.header('Authorization')
    const member = await AuthService.authenticateMember(authHeader)

    if (!member) {
      return response.unauthorized({ message: 'Veuillez vous connecter pour cotiser.' })
    }

    const payload = request.only([
      'month',
      'year',
      'amountFcfa',
      'paymentMethod',
      'paymentOperator',
      'phone',
    ])

    const month = parseInt(payload.month, 10) || (new Date().getMonth() + 1)
    const year = parseInt(payload.year, 10) || new Date().getFullYear()
    const amountFcfa = parseInt(payload.amountFcfa, 10) || 2000
    const paymentMethod = payload.paymentMethod === 'card' ? 'card' : 'mobile_money'
    const paymentOperator = payload.paymentOperator || (paymentMethod === 'card' ? 'Visa' : 'MTN')
    const phone = payload.phone || member.phone || ''

    if (month < 1 || month > 12) {
      return response.badRequest({ message: 'Mois invalide (1 à 12).' })
    }

    // Vérifier si ce mois est déjà payé
    const existing = await Contribution.query()
      .where('member_id', member.id)
      .where('month', month)
      .where('year', year)
      .where('status', 'paid')
      .first()

    if (existing) {
      return response.conflict({
        message: `La cotisation pour ${MONTH_NAMES[month - 1]} ${year} est déjà validée (Réf: ${existing.transactionReference}).`,
      })
    }

    // Générer référence unique professionnelle
    const refCode = crypto.randomBytes(3).toString('hex').toUpperCase()
    const reference = `EP-COT-${year}${month.toString().padStart(2, '0')}-${refCode}`

    const contribution = await Contribution.create({
      memberId: member.id,
      month,
      year,
      amountFcfa,
      paymentMethod,
      paymentOperator,
      phone,
      transactionReference: reference,
      status: 'paid',
      paidAt: DateTime.now(),
      notes: `Cotisation mensuelle ${MONTH_NAMES[month - 1]} ${year}`,
    })

    return response.created({
      success: true,
      message: `Votre cotisation de ${amountFcfa.toLocaleString('fr-FR')} FCFA pour ${MONTH_NAMES[month - 1]} ${year} a été enregistrée avec succès !`,
      receipt: {
        reference: contribution.transactionReference,
        monthName: MONTH_NAMES[month - 1],
        month,
        year,
        amountFcfa,
        paidAt: contribution.paidAt?.toFormat('dd/MM/yyyy HH:mm') || new Date().toLocaleString('fr-FR'),
        paymentMethod: paymentMethod === 'card' ? 'Carte bancaire' : 'Mobile Money',
        operator: paymentOperator,
        phone,
        memberName: member.name,
        matricule: member.matricule,
      },
    })
  }

  /**
   * Mise à jour du profil du membre
   */
  public async updateProfile({ request, response }: HttpContextContract) {
    const authHeader = request.header('Authorization')
    const member = await AuthService.authenticateMember(authHeader)

    if (!member) {
      return response.unauthorized({ message: 'Non autorisé.' })
    }

    const data = request.only(['phone', 'department', 'level', 'bio', 'imageUrl'])
    member.merge(data)
    await member.save()

    return response.ok({
      message: 'Profil mis à jour avec succès.',
      member: member.toJSON(),
    })
  }
}
