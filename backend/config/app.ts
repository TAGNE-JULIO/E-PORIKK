import Env from '@ioc:Adonis/Core/Env'
import proxyAddr from 'proxy-addr'
import { ServerConfig } from '@ioc:Adonis/Core/Server'

export const appKey: string = Env.get('APP_KEY')

export const http: ServerConfig = {
  trustProxy: proxyAddr.compile('loopback'),
  generateRequestId: false,
  subdomainOffset: 2,
  allowMethodSpoofing: false,
  etag: false,
  jsonpCallbackName: 'callback',
  cookie: {
    maxAge: '2h',
    path: '/',
    httpOnly: true,
    secure: false,
    sameSite: false,
  },
}
