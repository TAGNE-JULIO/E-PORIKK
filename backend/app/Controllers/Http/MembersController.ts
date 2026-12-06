import type { HttpContextContract } from '@ioc:Adonis/Core/HttpContext'
import Member from 'App/Models/Member'

export default class MembersController {
  public async index({ request, response }: HttpContextContract) {
    const status = request.input('status')
    const query = Member.query().orderBy('name', 'asc')
    if (status) query.where('status', status)
    return response.ok(await query)
  }

  public async show({ params, response }: HttpContextContract) {
    return response.ok(await Member.findOrFail(params.id))
  }

  public async store({ request, response }: HttpContextContract) {
    const data = request.only(['name','email','phone','role','department','imageUrl','bio','status'])
    return response.created(await Member.create(data))
  }

  public async update({ params, request, response }: HttpContextContract) {
    const member = await Member.findOrFail(params.id)
    member.merge(request.only(['name','email','phone','role','department','imageUrl','bio','status']))
    await member.save()
    return response.ok(member)
  }

  public async destroy({ params, response }: HttpContextContract) {
    const member = await Member.findOrFail(params.id)
    await member.delete()
    return response.ok({ message: 'Membre supprimé.' })
  }
}
