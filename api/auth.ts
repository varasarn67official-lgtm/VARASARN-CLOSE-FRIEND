import { handleGoogleAuth } from '../server/auth-proxy.js'

export default {
  fetch(request: Request) {
    return handleGoogleAuth(request, process.env)
  },
}
