import type { HttpContextContract } from '@ioc:Adonis/Core/HttpContext'
import Publication from 'App/Models/Publication'

export default class PublicationsController {
  /** GET /api/publications */
  public async index({ request, response }: HttpContextContract) {
    const section = request.input('section')
    const status = request.input('status')
    const page = request.input('page', 1)
    const limit = request.input('limit', 20)

    const query = Publication.query().orderBy('created_at', 'desc')
    if (section) query.where('section', section)
    if (status)  query.where('status', status)

    const result = await query.paginate(page, limit)
    return response.ok(result)
  }

  /** GET /api/publications/:id */
  public async show({ params, response }: HttpContextContract) {
    const publication = await Publication.findOrFail(params.id)
    return response.ok(publication)
  }

  /** POST /api/publications */
  public async store({ request, response }: HttpContextContract) {
    const data = request.only([
      'section', 'eventDate', 'title', 'summary', 'body',
      'imageUrl', 'role', 'tags', 'price', 'status',
    ])
    const publication = await Publication.create(data)
    return response.created(publication)
  }

  /** PATCH /api/publications/:id */
  public async update({ params, request, response }: HttpContextContract) {
    const publication = await Publication.findOrFail(params.id)
    const data = request.only([
      'section', 'eventDate', 'title', 'summary', 'body',
      'imageUrl', 'role', 'tags', 'price', 'status',
    ])
    publication.merge(data)
    await publication.save()
    return response.ok(publication)
  }

  /** DELETE /api/publications/:id */
  public async destroy({ params, response }: HttpContextContract) {
    const publication = await Publication.findOrFail(params.id)
    await publication.delete()
    return response.ok({ message: 'Publication supprimée.' })
  }
}
