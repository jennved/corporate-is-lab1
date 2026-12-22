import { zodResolver } from '@hookform/resolvers/zod'
import { useQueryClient } from '@tanstack/react-query'
import { useForm, useWatch } from 'react-hook-form'
import { z } from '../lib/zod'
import { api, toApiError } from '../api/client'
import { productQuery } from '../api/queries'

const schema = z.object({
  rating: z.string().regex(/^[1-5]$/, 'Выберите оценку'),
  text: z.string().trim().min(1, 'Введите отзыв'),
})

function Stars({ register, rating }: {
  register: ReturnType<import('react-hook-form').UseFormRegister<z.infer<typeof schema>>>
  rating: number
}) {
  return (
    <fieldset className="stars">
      <legend>Оценка</legend>
      {[1, 2, 3, 4, 5].map(n => (
        <label key={n}>
          <input type="radio" {...register} value={n} aria-label={String(n)} />
          <span aria-hidden="true">{n <= rating ? '★' : '☆'}</span>
        </label>
      ))}
    </fieldset>
  )
}

export default function ReviewForm({ slug }: { slug: string }) {
  const client = useQueryClient()
  const { control, register, handleSubmit, setError, formState: { errors, isSubmitting, isSubmitSuccessful } } =
    useForm<z.infer<typeof schema>>({ resolver: zodResolver(schema), defaultValues: {rating: '', text: ''} })
  const rating = useWatch({ control, name: 'rating' })

  const submit = handleSubmit(async values => {
    try {
      const { error, response } = await api.POST('/api/catalog/products/{slug}/reviews/', {
        params: { path: { slug } },
        body: { rating: Number(values.rating), text: values.text },
      })
      if (!response.ok) throw toApiError(response, error)
      await Promise.all([
        client.invalidateQueries({ queryKey: productQuery(slug).queryKey }),
        client.invalidateQueries({ queryKey: ['products', 'list'] }),
      ])
    } catch (error) {
      setError('root', { message: error instanceof Error ? error.message : 'Ошибка отправки' })
    }
  })

  if (isSubmitSuccessful) return <p role="status">Спасибо за отзыв!</p>
  return (
    <>
      {errors.root && <p role="alert">{errors.root.message}</p>}
      <form className="form" onSubmit={submit}>
        <Stars register={register('rating')} rating={Number(rating)} />
        {errors.rating && <span role="alert">{errors.rating.message}</span>}
        <label>Текст отзыва<textarea {...register('text')} /></label>
        {errors.text && <span role="alert">{errors.text.message}</span>}
        <button disabled={isSubmitting}>Отправить отзыв</button>
      </form>
    </>
  )
}
