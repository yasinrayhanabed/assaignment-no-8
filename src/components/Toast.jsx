import { useAppContext } from '../context/AppContext'

const Toast = () => {
  const { toast } = useAppContext()

  if (!toast) return null

  return (
    <div className="toast toast-top toast-end z-50">
      <div className={`alert ${toast.type === 'success' ? 'alert-success' : 'alert-info'}`}>
        <span>{toast.message}</span>
      </div>
    </div>
  )
}

export default Toast