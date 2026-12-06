import type { HttpContextContract } from '@ioc:Adonis/Core/HttpContext'
import Event from 'App/Models/Event'

export default class EventsController {
  public async index({ request, response }: HttpContextContract) {
    const status = request.input('status')
    const query = Event.query().orderBy('event_date', 'asc')
    if (status) query.where('status', status)
    return response.ok(await query)
  }

  public async show({ params, response }: HttpContextContract) {
    return response.ok(await Event.findOrFail(params.id))
  }

  public async store({ request, response }: HttpContextContract) {
    const data = request.only(['title','description','location','imageUrl','eventDate','eventTime','tags','status'])
    return response.created(await Event.create(data))
  }

  public async update({ params, request, response }: HttpContextContract) {
    const event = await Event.findOrFail(params.id)
    event.merge(request.only(['title','description','location','imageUrl','eventDate','eventTime','tags','status']))
    await event.save()
    return response.ok(event)
  }

  public async destroy({ params, response }: HttpContextContract) {
    const event = await Event.findOrFail(params.id)
    await event.delete()
    return response.ok({ message: 'Événement supprimé.' })
  }
}
