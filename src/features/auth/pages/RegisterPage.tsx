import { assetUrl } from '@/lib/assetUrl'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Link, useNavigate } from 'react-router'
import { ROUTES } from '@/constants/routes'
import { strings } from '@/constants/strings/en'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Container } from '@/components/ui/Container'
import { useRegister } from '../hooks'
import { registerSchema, type RegisterFormValues } from '../schemas'
import styles from './AuthPage.module.css'

export function RegisterPage() {
  const navigate = useNavigate()
  const register_ = useRegister()

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: { name: '', email: '', phone: '', password: '', confirmPassword: '' },
  })

  const onSubmit = ({ confirmPassword: _confirm, ...values }: RegisterFormValues) =>
    register_.mutate(values, { onSuccess: () => navigate(ROUTES.account.root, { replace: true }) })

  return (
    <Container>
      <div className={styles.layout}>
        <section className={styles.panel} aria-labelledby="register-title">
          <div>
            <h1 id="register-title">{strings.auth.registerTitle}</h1>
            <p className={styles.subtitle}>{strings.auth.registerSubtitle}</p>
          </div>

          <form className={styles.form} onSubmit={handleSubmit(onSubmit)} noValidate>
            {register_.error && (
              <p role="alert" className={styles.formError}>
                {register_.error.message}
              </p>
            )}
            <Input label={strings.auth.fullName} autoComplete="name" error={errors.name?.message} {...register('name')} />
            <Input
              label={strings.auth.email}
              type="email"
              autoComplete="email"
              error={errors.email?.message}
              {...register('email')}
            />
            <Input
              label={strings.auth.phone}
              type="tel"
              inputMode="numeric"
              autoComplete="tel-national"
              error={errors.phone?.message}
              {...register('phone')}
            />
            <Input
              label={strings.auth.password}
              type="password"
              autoComplete="new-password"
              error={errors.password?.message}
              {...register('password')}
            />
            <Input
              label={strings.auth.confirmPassword}
              type="password"
              autoComplete="new-password"
              error={errors.confirmPassword?.message}
              {...register('confirmPassword')}
            />
            <Button type="submit" fullWidth loading={register_.isPending}>
              {strings.auth.register}
            </Button>
          </form>

          <p className={styles.footer}>
            {strings.auth.haveAccount} <Link to={ROUTES.login}>{strings.auth.signIn}</Link>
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
