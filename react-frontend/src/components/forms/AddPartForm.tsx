import React from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useAuth } from '@/context/AuthContext'
import { useAddPart } from '@/hooks/useSellerParts'
import { getErrorMessage } from '@/lib/utils/error-handler'
import { addPartSchema, type AddPartFormData } from '@/lib/validations'
import styles from './AddPartForm.module.css'

const AddPartForm: React.FC = () => {
  const { seller } = useAuth()
  const addPartMutation = useAddPart()

  const {
    register,
    handleSubmit,
    reset,
    setError,
    watch,
    formState: { errors },
  } = useForm<AddPartFormData>({
    resolver: zodResolver(addPartSchema),
    mode: 'onBlur',
  })

  const selectedImage = watch('pimage')

  const onSubmit = (data: AddPartFormData): void => {
    if (!seller?.id) {
      setError('root', { message: 'You must be logged in as a seller' })
      return
    }

    addPartMutation.mutate(
      { data, sellerId: seller.id },
      {
        onSuccess: () => {
          reset()
          // Success handled by React Query cache invalidation
        },
        onError: (error) => {
          setError('root', { message: getErrorMessage(error) })
        },
      }
    )
  }

  return (
    <form className={styles.addPart} onSubmit={handleSubmit(onSubmit)}>
      <h1>Add Parts</h1>
      {errors.root && <div className={styles.error}>{errors.root.message}</div>}
      {addPartMutation.isSuccess && (
        <div className={styles.success}>Part added successfully!</div>
      )}
      
      <ul className={styles.sellerProfile}>
        <li className={styles.field}>
          <span>Part Image</span>
          <input type="file" accept="image/*" {...register('pimage')} />
          {errors.pimage && <span className={styles.fieldError}>{errors.pimage.message}</span>}
          {selectedImage && (
            <p className={styles.fileInfo}>Selected: {selectedImage.name}</p>
          )}
        </li>

        <li className={styles.field}>
          <span>Part Name</span>
          <input type="text" placeholder="Part Name" {...register('pname')} />
          {errors.pname && <span className={styles.fieldError}>{errors.pname.message}</span>}
        </li>

        <li className={styles.field}>
          <span>Part Model</span>
          <input type="text" placeholder="Part model" {...register('pmodel')} />
          {errors.pmodel && <span className={styles.fieldError}>{errors.pmodel.message}</span>}
        </li>

        <li className={styles.field}>
          <span>Part Category</span>
          <select {...register('pcat')}>
            <option value="">Part Category</option>
            <option value="Mechanical Parts">Mechanical Parts</option>
            <option value="Oils and Fluids">Oils and Fluids</option>
            <option value="Accessories and Equipments">Accessories and Equipments</option>
            <option value="Tools">Tools</option>
            <option value="Car Detailing">Car Detailing</option>
          </select>
          {errors.pcat && <span className={styles.fieldError}>{errors.pcat.message}</span>}
        </li>

        <li className={styles.field}>
          <span>Part Description</span>
          <input type="text" placeholder="Part Description" {...register('pdes')} />
          {errors.pdes && <span className={styles.fieldError}>{errors.pdes.message}</span>}
        </li>

        <li className={styles.field}>
          <span>Part Year</span>
          <input type="text" placeholder="Part Year" {...register('pyear')} />
          {errors.pyear && <span className={styles.fieldError}>{errors.pyear.message}</span>}
        </li>

        <li className={styles.field}>
          <span>Part Price</span>
          <input type="text" placeholder="Part Price" {...register('pprice')} />
          {errors.pprice && <span className={styles.fieldError}>{errors.pprice.message}</span>}
        </li>

        <li className={styles.field}>
          <span>Part Quantity</span>
          <input type="number" placeholder="Part Quantity" {...register('pquan')} />
          {errors.pquan && <span className={styles.fieldError}>{errors.pquan.message}</span>}
        </li>

        <li className={styles.field}>
          <span>Car Brand</span>
          <input type="text" placeholder="Car Brand" {...register('cbrand')} />
          {errors.cbrand && <span className={styles.fieldError}>{errors.cbrand.message}</span>}
        </li>

        <li className={styles.field}>
          <span>Car Name</span>
          <input type="text" placeholder="Car Name" {...register('cname')} />
          {errors.cname && <span className={styles.fieldError}>{errors.cname.message}</span>}
        </li>

        <li className={styles.field}>
          <span>Car Type</span>
          <input type="text" placeholder="Car type" {...register('ctype')} />
          {errors.ctype && <span className={styles.fieldError}>{errors.ctype.message}</span>}
        </li>

        <li className={styles.field}>
          <span>Car Consumption</span>
          <input type="text" placeholder="Car consumption" {...register('cconsum')} />
          {errors.cconsum && <span className={styles.fieldError}>{errors.cconsum.message}</span>}
        </li>

        <li className={styles.field}>
          <span>Car Year</span>
          <input type="text" placeholder="Car year" {...register('cyear')} />
          {errors.cyear && <span className={styles.fieldError}>{errors.cyear.message}</span>}
        </li>

        <div className={styles.submit}>
          <button type="submit" disabled={addPartMutation.isPending}>
            {addPartMutation.isPending ? 'Adding...' : 'Add Part'}
          </button>
        </div>
      </ul>
    </form>
  )
}

export default AddPartForm

