import { useEffect, useState } from 'react'
import './Auth.css'
import { getWorkOSSignUpUrl } from './workos'
import Text from '../../../Design/Texts/Text';
import Button from '../../../Design/Button/Button';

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
            <Text textType='H4' weight='500' color='Black' font='Geist' >Complete your setup</Text>
            <Text>Fill out the required information to complete your setup. (Already filled out? Ignore)</Text>
            <a href="https://forms.gle/hkx77BabosoTQLTcA" target="_blank" rel="noopener noreferrer">
              <Button>
                Complete your setup, Grab your $200 Free Credit
              </Button>

            </a>
          </>
        )}
      </section>
    </main>
  )
}
