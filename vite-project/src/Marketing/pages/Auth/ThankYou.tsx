import { useEffect, useState } from 'react'
import './Auth.css'
import { getWorkOSSignUpUrl } from './workos'

type CallbackState =
  | { status: 'checking' }
  | { status: 'success' }
  | { status: 'error'; message: string }

export function meta() {
  return [
    { title: 'Thank you | Samisher' },
    { name: 'robots', content: 'noindex, nofollow' },
  ]
}

export default function ThankYou() {
  const [callbackState, setCallbackState] = useState<CallbackState>({
    status: 'checking',
  })

  useEffect(() => {
    const callbackParams = new URLSearchParams(window.location.search)
    const error = callbackParams.get('error')

    if (error) {
      setCallbackState({
        status: 'error',
        message:
          callbackParams.get('error_description') ??
          'Registration could not be completed. Please try again.',
      })
      return
    }

    if (callbackParams.has('code')) {
      window.history.replaceState({}, '', window.location.pathname)
      setCallbackState({ status: 'success' })
      return
    }

    setCallbackState({
      status: 'error',
      message: 'We could not confirm your registration. Please try again.',
    })
  }, [])

  return (
    <main className="AuthPage">
      <section className="AuthCard" aria-live="polite">
        {callbackState.status === 'checking' ? (
          <>
            <h1>Checking your registration</h1>
            <p>Please wait a moment.</p>
          </>
        ) : callbackState.status === 'error' ? (
          <>
            <h1>Registration wasn’t completed</h1>
            <p>{callbackState.message}</p>
            <button
              className="AuthCard-Action"
              onClick={() =>
                window.location.assign(
                  getWorkOSSignUpUrl(window.location.origin),
                )
              }
              type="button"
            >
              Try again
            </button>
          </>
        ) : (
          <>
            <h1>Thank you for registering</h1>
            <p>We’ll connect with you as soon as possible.</p>
            <a href="/">Back to Samisher</a>
          </>
        )}
      </section>
    </main>
  )
}
