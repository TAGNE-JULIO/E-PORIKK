import Logger from '@ioc:Adonis/Core/Logger'
import HttpExceptionHandler from '@ioc:Adonis/Core/HttpExceptionHandler'

export default class ExceptionHandler extends HttpExceptionHandler {
  protected statusPages = {
    '404': 'errors/404',
    '500..599': 'errors/500',
  }

  constructor() {
    super(Logger)
  }

  public async handle(error: any, ctx: any) {
    console.error('SERVER ERROR CAUGHT:', error)
    return super.handle(error, ctx)
  }
}
