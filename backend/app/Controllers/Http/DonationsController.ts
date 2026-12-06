import type { HttpContextContract } from '@ioc:Adonis/Core/HttpContext'
import Donation from 'App/Models/Donation'

export default class DonationsController {
  public async index({ request, response }: HttpContextContract) {
    const status = request.input('status')
    const query = Donation.query().orderBy('created_at', 'desc')
    if (status) query.where('status', status)
    return response.ok(await query)
  }

  public async store({ request, response }: HttpContextContract) {
    const data = request.only([
      'amountFcfa','label','paymentMethod','stripeSessionId',
      'status','donorName','donorEmail',
    ])
    return response.created(await Donation.create(data))
  }
}
