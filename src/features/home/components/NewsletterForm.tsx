import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { strings } from '@/constants/strings/en'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { useSubscribe } from '../newsletter'
import { newsletterSchema, type NewsletterValues } from '../schemas'
import styles from './NewsletterForm.module.css'

export function NewsletterForm() {
  const subscribe = useSubscribe()
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<NewsletterValues>({
    resolver: zodResolver(newsletterSchema),
    defaultValues: { email: '' },
  })

  const onSubmit = handleSubmit(async (values) => {
    try {
      await subscribe.mutateAsync(values.email)
      reset()
    } catch {
      // The error is reported below through subscribe.isError.
    }
  })

  return (
    <form className={styles.form} onSubmit={onSubmit} noValidate>
      <div className={styles.row}>
        <Input
          label={strings.sections.newsletterLabel}
          type="email"
          autoComplete="email"
          placeholder={strings.sections.newsletterPlaceholder}
          error={errors.email?.message}
          {...register('email')}
        />
        <Button type="submit" loading={subscribe.isPending} className={styles.submit}>
          {strings.sections.newsletterCta}
        </Button>
      </div>
      <p role="status" className={styles.status}>
        {subscribe.isSuccess && strings.sections.newsletterSuccess}
        {subscribe.isError && strings.sections.newsletterFailed}
      </p>
    </form>
  )
}
