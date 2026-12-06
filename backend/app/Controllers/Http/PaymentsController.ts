import type { HttpContextContract } from '@ioc:Adonis/Core/HttpContext'
import crypto from 'node:crypto'

export default class PaymentsController {
  /**
   * Mock paiement pour la page Nous Soutenir
   */
  public async mock({ request, response }: HttpContextContract) {
    const payload = request.only([
      'amount',
      'method',
      'cardNumber',
      'expiry',
      'cvc',
      'cardHolder',
      'mobileOperator',
      'mobileNumber',
    ])

    const amount = Number(payload.amount)
    if (!amount || amount <= 0) {
      return response.badRequest({ error: 'Montant invalide' })
    }

    if (payload.method === 'card') {
      if (!payload.cardNumber || payload.cardNumber.replace(/\s+/g, '').length < 13) {
        return response.badRequest({ error: 'Numéro de carte invalide' })
      }
      if (!payload.expiry || !/^\d{2}\/\d{2}$/.test(payload.expiry)) {
        return response.badRequest({ error: "Date d'expiration invalide (MM/AA)" })
      }
    } else if (payload.method === 'mobile_money') {
      if (!payload.mobileNumber || payload.mobileNumber.replace(/\D/g, '').length < 9) {
        return response.badRequest({ error: 'Numéro Mobile Money invalide' })
      }
    }

    const reference = `MOCK-${new Date().toISOString().slice(0, 10).replace(/-/g, '')}-${crypto.randomBytes(3).toString('hex').toUpperCase()}`

    return response.ok({
      success: true,
      reference,
      amount,
      method: payload.method,
      message: 'Paiement simulé validé avec succès sans débit réel.',
    })
  }
}
