import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { strings } from '@/constants/strings/en'
import { isApiError } from '@/services/http/ApiError'
import { Button } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { Input } from '@/components/ui/Input'
import { EmptyState } from '@/components/feedback/EmptyState'
import { ErrorState } from '@/components/feedback/ErrorState'
import { Spinner } from '@/components/ui/Spinner'
import { useAddAddress, useAddresses, useRemoveAddress } from '../hooks'
import { addressBookSchema, type AddressBookValues } from '../schemas'
import styles from './AddressBookPage.module.css'

/** Saved delivery addresses. Checkout reuses them so customers do not retype details. */
export function AddressBookPage() {
  const addresses = useAddresses()
  const add = useAddAddress()
  const remove = useRemoveAddress()
  const [showForm, setShowForm] = useState(false)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<AddressBookValues>({
    resolver: zodResolver(addressBookSchema),
    defaultValues: { fullName: '', phone: '', line1: '', line2: '', city: '', state: '', pinCode: '' },
  })

  const onSubmit = (values: AddressBookValues) => {
    add.mutate(
      { ...values, line2: values.line2 || undefined },
      {
        onSuccess: () => {
          reset()
          setShowForm(false)
        },
      },
    )
  }

  return (
    <Container>
      <header className={styles.header}>
        <h1>{strings.shop.account.addressesTitle}</h1>
        <p className={styles.intro}>{strings.shop.account.addressesIntro}</p>
        {!showForm && (
          <Button variant="secondary" onClick={() => setShowForm(true)}>
            {strings.shop.account.add}
          </Button>
        )}
      </header>

      {showForm && (
        <form className={styles.form} onSubmit={handleSubmit(onSubmit)} noValidate>
          <div className={styles.grid2}>
            <Input label={strings.checkout.fullName} autoComplete="name" error={errors.fullName?.message} {...register('fullName')} />
            <Input label={strings.checkout.phone} type="tel" inputMode="numeric" error={errors.phone?.message} {...register('phone')} />
          </div>
          <Input label={strings.checkout.line1} autoComplete="address-line1" error={errors.line1?.message} {...register('line1')} />
          <Input label={strings.checkout.line2} autoComplete="address-line2" error={errors.line2?.message} {...register('line2')} />
          <div className={styles.grid2}>
            <Input label={strings.checkout.city} autoComplete="address-level2" error={errors.city?.message} {...register('city')} />
            <Input label={strings.checkout.state} autoComplete="address-level1" error={errors.state?.message} {...register('state')} />
          </div>
          <Input label={strings.checkout.pinCode} inputMode="numeric" maxLength={6} autoComplete="postal-code" error={errors.pinCode?.message} {...register('pinCode')} />
          {add.isError && (
            <p role="alert" className={styles.error}>
              {isApiError(add.error) ? add.error.message : strings.errors.generic}
            </p>
          )}
          <div className={styles.actions}>
            <Button variant="ghost" onClick={() => setShowForm(false)}>
              {strings.common.cancel}
            </Button>
            <Button type="submit" loading={add.isPending}>
              {strings.shop.account.saveAddress}
            </Button>
          </div>
        </form>
      )}

      {addresses.isPending && <Spinner />}
      {addresses.isError && <ErrorState onRetry={() => void addresses.refetch()} />}
      {addresses.data && addresses.data.length === 0 && (
        <EmptyState title={strings.shop.account.empty} />
      )}

      {addresses.data && addresses.data.length > 0 && (
        <section aria-labelledby="saved-addresses-title">
          <h2 id="saved-addresses-title" className={styles.subtitle}>
            {strings.shop.account.saved}
          </h2>
          <ul className={styles.list} role="list">
            {addresses.data.map((address) => (
              <li key={address.id} className={styles.card}>
                <p>
                  <strong>{address.fullName}</strong>
                  <br />
                  {address.line1}
                  {address.line2 ? `, ${address.line2}` : ''}
                  <br />
                  {address.city}, {address.state} {address.pinCode}
                  <br />
                  {address.phone}
                </p>
                <button
                  type="button"
                  className={styles.remove}
                  disabled={remove.isPending}
                  onClick={() => {
                    if (window.confirm(strings.shop.account.removeConfirm)) remove.mutate(address.id)
                  }}
                >
                  {strings.shop.account.remove}
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}
    </Container>
  )
}
