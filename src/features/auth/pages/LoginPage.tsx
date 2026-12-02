import { assetUrl } from '@/lib/assetUrl'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Link, useLocation, useNavigate } from 'react-router'
import { ROUTES } from '@/constants/routes'
import { strings } from '@/constants/strings/en'
import { isApiError } from '@/services/http/ApiError'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Container } from '@/components/ui/Container'
import { useLogin } from '../hooks'
import { loginSchema, type LoginFormValues } from '../schemas'
import styles from './AuthPage.module.css'

/** Only same-origin relative paths are accepted as a post-login destination. */
function safeReturnPath(value: unknown): string {
  return typeof value === 'string' && value.startsWith('/') && !value.startsWith('//')
    ? value
    : ROUTES.account.root
}

export function LoginPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const login = useLogin()
  const returnTo = safeReturnPath((location.state as { from?: unknown } | null)?.from)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
  })

  const onSubmit = (values: LoginFormValues) =>
    login.mutate(values, { onSuccess: () => navigate(returnTo, { replace: true }) })

  const formError = login.error
    ? isApiError(login.error) && login.error.status === 401
      ? strings.auth.invalidCredentials
      : login.error.message
    : null

  return (
    <Container>
      <div className={styles.layout}>
        <section className={styles.panel} aria-labelledby="login-title">
          <div>
            <h1 id="login-title">{strings.auth.loginTitle}</h1>
            <p className={styles.subtitle}>{strings.auth.loginSubtitle}</p>
          </div>

          <form className={styles.form} onSubmit={handleSubmit(onSubmit)} noValidate>
            {formError && (
              <p role="alert" className={styles.formError}>
                {formError}
              </p>
            )}
            <Input
              label={strings.auth.email}
              type="email"
              autoComplete="email"
              error={errors.email?.message}
              {...register('email')}
            />
            <Input
              label={strings.auth.password}
              type="password"
              autoComplete="current-password"
              error={errors.password?.message}
              {...register('password')}
            />
            <Button type="submit" fullWidth loading={login.isPending}>
              {strings.auth.signIn}
            </Button>
          </form>

          <p className={styles.footer}>
            {strings.auth.noAccount} <Link to={ROUTES.register}>{strings.auth.register}</Link>
          </p>
        </section>
        <img
          src={assetUrl('assets/products/orla-sectional-sofa.webp')}
          alt=""
          className={styles.visual}
          width={1144}
          height={1130}
        />
      </div>
    </Container>
  )
}
