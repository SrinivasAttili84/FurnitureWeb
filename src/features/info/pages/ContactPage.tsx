import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { strings } from '@/constants/strings/en'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Container } from '@/components/ui/Container'
import { Input } from '@/components/ui/Input'
import { PageHeader } from '@/components/ui/PageHeader'
import { Select } from '@/components/ui/Select'
import { Textarea } from '@/components/ui/Textarea'
import { ROUTES } from '@/constants/routes'
import { useSubmitContact } from '../api'
import { contactSchema, type ContactValues } from '../schemas'
import styles from './InfoPage.module.css'

const c = strings.contact

export function ContactPage() {
  const submit = useSubmitContact()
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: '', email: '', phone: '', topic: undefined, message: '' },
  })

  const onSubmit = handleSubmit(async (values) => {
    try {
      await submit.mutateAsync(values)
      reset()
    } catch {
      // Reported below through submit.isError.
    }
  })

  return (
    <Container>
      <PageHeader
        title={c.title}
        eyebrow={c.eyebrow}
        description={c.intro}
        breadcrumb={[{ label: strings.common.home, to: ROUTES.home }, { label: c.eyebrow }]}
      />

      <div className={styles.twoColumn}>
        <section aria-labelledby="contact-form-title">
          <h2 id="contact-form-title" className={styles.sectionTitle}>
            {c.eyebrow}
          </h2>

          {submit.isSuccess ? (
            <Card tone="muted" padding="lg" role="status">
              <h3 className={styles.successTitle}>{c.successTitle}</h3>
              <p>{c.successBody(submit.data.reference)}</p>
              <Button variant="secondary" className={styles.againButton} onClick={() => submit.reset()}>
                {strings.common.continue}
              </Button>
            </Card>
          ) : (
            <form className={styles.form} onSubmit={onSubmit} noValidate>
              <p className={styles.hint}>{c.requiredHint}</p>
              <div className={styles.row}>
                <Input label={`${c.name} *`} autoComplete="name" error={errors.name?.message} {...register('name')} />
                <Input label={`${c.email} *`} type="email" autoComplete="email" error={errors.email?.message} {...register('email')} />
              </div>
              <div className={styles.row}>
                <Input label={c.phone} type="tel" autoComplete="tel" inputMode="numeric" error={errors.phone?.message} {...register('phone')} />
                <Select label={`${c.topic} *`} error={errors.topic?.message} {...register('topic')}>
                  <option value="">{c.topicPlaceholder}</option>
                  {Object.entries(c.topicOptions).map(([value, label]) => (
                    <option key={value} value={value}>
                      {label}
                    </option>
                  ))}
                </Select>
              </div>
              <Textarea
                label={`${c.message} *`}
                rows={6}
                placeholder={c.messagePlaceholder}
                error={errors.message?.message}
                {...register('message')}
              />
              {submit.isError && (
                <p role="alert" className={styles.error}>
                  {c.failed}
                </p>
              )}
              <div>
                <Button type="submit" size="lg" loading={isSubmitting || submit.isPending}>
                  {isSubmitting || submit.isPending ? c.submitting : c.submit}
                </Button>
              </div>
            </form>
          )}
        </section>

        <aside className={styles.side} aria-label={c.infoTitle}>
          <Card tone="muted" padding="lg">
            <h2 className={styles.sectionTitle}>{c.showroomLabel}</h2>
            <p>{c.showroomAddress}</p>
          </Card>
          <Card padding="lg">
            <h2 className={styles.sectionTitle}>{c.infoTitle}</h2>
            <dl className={styles.details}>
              <div>
                <dt>{c.emailLabel}</dt>
                <dd>
                  <a href={`mailto:${c.emailValue}`}>{c.emailValue}</a>
                </dd>
              </div>
              <div>
                <dt>{c.phoneLabel}</dt>
                <dd>
                  <a href={`tel:${c.phoneValue.replace(/\s/g, '')}`}>{c.phoneValue}</a>
                </dd>
              </div>
              <div>
                <dt>{c.hoursLabel}</dt>
                <dd>{c.hours}</dd>
              </div>
            </dl>
          </Card>
        </aside>
      </div>
    </Container>
  )
}
