const workosClientId = 'client_01M8BQMQAAJFRFPCCSQGY4WB9H'

export function getWorkOSSignUpUrl(origin: string) {
  const authorizationUrl = new URL(
    'https://api.workos.com/user_management/authorize',
  )
  authorizationUrl.searchParams.set('client_id', workosClientId)
  authorizationUrl.searchParams.set('provider', 'authkit')
  authorizationUrl.searchParams.set(
    'redirect_uri',
    new URL('/thank-you/', origin).toString(),
  )
  authorizationUrl.searchParams.set('response_type', 'code')
  authorizationUrl.searchParams.set('screen_hint', 'sign-up')

  return authorizationUrl.toString()
}
